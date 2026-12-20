const {createHash, createHmac, randomBytes, randomInt, timingSafeEqual} = require("node:crypto");
const {createServer} = require("node:http");
const {readFile} = require("node:fs/promises");
const path = require("node:path");
const {applyApiCors} = require("../lib/api-cors");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const CODE_TTL_MS = 10 * 60 * 1000;
const RESEND_INTERVAL_MS = 60 * 1000;
const IP_WINDOW_MS = 60 * 60 * 1000;
const MAX_IP_SENDS_PER_WINDOW = 5;
const MAX_VERIFY_ATTEMPTS = 5;
const pendingCodes = new Map();
const emailSendTimes = new Map();
const ipSendTimes = new Map();
const codeSecret = process.env.VERIFICATION_SECRET || createHash("sha256").update(require("node:crypto").randomBytes(32)).digest("hex");

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 8192) throw new HttpError(413, "Die Anfrage ist zu groß.");
  }
  try {
    return JSON.parse(body);
  } catch {
    throw new HttpError(400, "Die Anfrage enthält ungültige Daten.");
  }
}

function normalizedEmail(value) {
  if (typeof value !== "string") throw new HttpError(400, "Bitte gib eine gültige E‑Mail-Adresse ein.");
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, "Bitte gib eine gültige E‑Mail-Adresse ein.");
  }
  return email;
}

function normalizedSender(value) {
  if (typeof value !== "string") return null;
  const sender = value.trim();
  if (!sender || /[\r\n]/.test(sender)) return null;

  const match = sender.match(/(?:^|<)([^<>\s]+@[^<>\s]+\.[^<>\s]+)>?$/);
  return match ? sender : null;
}

function rateLimit(email, ip, now) {
  const emailNextAllowed = emailSendTimes.get(email) || 0;
  if (now < emailNextAllowed) {
    throw new HttpError(429, "Bitte warte kurz, bevor du einen neuen Code anforderst.");
  }

  const recent = (ipSendTimes.get(ip) || []).filter(timestamp => now - timestamp < IP_WINDOW_MS);
  if (recent.length >= MAX_IP_SENDS_PER_WINDOW) {
    throw new HttpError(429, "Zu viele Code-Anfragen. Bitte versuche es später erneut.");
  }
  return recent;
}

function digestCode(email, code) {
  return createHmac("sha256", codeSecret).update(`${email}:${code}`).digest();
}

async function sendCode(request, response) {
  const {email: rawEmail} = await readJson(request);
  const email = normalizedEmail(rawEmail);
  const apiKey = process.env.RESEND_API_KEY;
  const from = normalizedSender(process.env.EMAIL_FROM);
  if (!apiKey) {
    throw new HttpError(503, "Der E‑Mail-Versand ist noch nicht eingerichtet. Bitte Resend und die Absenderadresse konfigurieren.");
  }
  if (!from) {
    throw new HttpError(503, "Der E‑Mail-Absender ist ungültig. Bitte EMAIL_FROM als Adresse oder „Name <adresse@domain.de>“ konfigurieren.");
  }

  const now = Date.now();
  const ip = request.socket.remoteAddress || "unknown";
  const recent = rateLimit(email, ip, now);
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  let resendResponse;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "Dein Duopingo-Bestätigungscode",
        text: `Dein Duopingo-Bestätigungscode lautet: ${code}\n\nDer Code ist 10 Minuten gültig. Wenn du das nicht angefordert hast, kannst du diese E-Mail ignorieren.`,
        html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#edf4ff;background:#05070b;padding:32px;border-radius:20px"><h1 style="color:#69a0ff">Duopingo</h1><p>Dein Bestätigungscode lautet:</p><p style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#69a0ff">${code}</p><p>Der Code ist 10 Minuten gültig. Wenn du das nicht angefordert hast, kannst du diese E-Mail ignorieren.</p><p style="color:#92a2b8">Duopingo – Learn something new every day.</p></div>`
      })
    });
  } catch {
    throw new HttpError(502, "Der Bestätigungscode konnte gerade nicht versendet werden. Bitte versuche es erneut.");
  }

  if (!resendResponse.ok) {
    let resendError = "";
    try {
      const details = await resendResponse.json();
      resendError = details?.message || details?.error || "";
    } catch {}
    console.error(`Resend rejected an email request (HTTP ${resendResponse.status})${resendError ? `: ${resendError}` : "."}`);
    throw new HttpError(502, "Der Bestätigungscode konnte gerade nicht versendet werden. Prüfe den API-Key und die in Resend verifizierte Absenderadresse.");
  }

  pendingCodes.set(email, {digest: digestCode(email, code), expiresAt: now + CODE_TTL_MS, attempts: 0});
  const verificationToken=randomBytes(24).toString("base64url");
  pendingCodes.set(`${email}:token`, verificationToken);
  emailSendTimes.set(email, now + RESEND_INTERVAL_MS);
  recent.push(now);
  ipSendTimes.set(ip, recent);
  json(response, 200, {ok: true, verificationToken, message: "Der Code wurde versendet. Prüfe auch deinen Spam-Ordner."});
}

async function verifyCode(request, response) {
  const {email: rawEmail, code: rawCode, verificationToken: suppliedToken} = await readJson(request);
  const email = normalizedEmail(rawEmail);
  const code = typeof rawCode === "string" ? rawCode.trim() : "";
  if (!/^\d{6}$/.test(code)) throw new HttpError(400, "Bitte gib den sechsstelligen Code ein.");

  const pending = pendingCodes.get(email);
  if(!suppliedToken || suppliedToken!==pendingCodes.get(`${email}:token`)) {
    throw new HttpError(400, "Bitte fordere zuerst einen neuen Code an.");
  }
  if (!pending || pending.expiresAt <= Date.now()) {
    pendingCodes.delete(email);
    pendingCodes.delete(`${email}:token`);
    throw new HttpError(400, "Der Code ist abgelaufen oder wurde nicht angefordert. Bitte fordere einen neuen an.");
  }
  const actual = digestCode(email, code);
  if (!timingSafeEqual(pending.digest, actual)) {
    pending.attempts++;
    if (pending.attempts >= MAX_VERIFY_ATTEMPTS) {
      pendingCodes.delete(email);
      throw new HttpError(429, "Zu viele falsche Versuche. Bitte fordere einen neuen Code an.");
    }
    throw new HttpError(400, "Der Code stimmt nicht. Bitte überprüfe deine E‑Mail.");
  }
  pendingCodes.delete(email);
  json(response, 200, {ok: true, verified: true});
}

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".webmanifest": "application/manifest+json; charset=utf-8"
};

async function serveStatic(urlPath, response) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPath);
  } catch {
    throw new HttpError(400, "Ungültiger Pfad.");
  }
  const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
  const filePath = path.resolve(ROOT, relativePath);
  if (!filePath.startsWith(`${ROOT}${path.sep}`)) throw new HttpError(403, "Zugriff verweigert.");

  let content;
  try {
    content = await readFile(filePath);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EISDIR") throw new HttpError(404, "Datei nicht gefunden.");
    throw error;
  }
  response.writeHead(200, {
    "Content-Type": MIME_TYPES[path.extname(filePath)] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store"
  });
  response.end(content);
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://localhost");
    if (url.pathname === "/api/send-code" || url.pathname === "/api/verify-code") {
      applyApiCors(request, response);
      if (request.method === "OPTIONS") {
        response.writeHead(204);
        response.end();
        return;
      }
      if (request.method !== "POST") throw new HttpError(405, "Diese Methode wird nicht unterstützt.");
      if (url.pathname === "/api/send-code") await sendCode(request, response);
      else await verifyCode(request, response);
      return;
    }
    if (url.pathname.startsWith("/api/")) throw new HttpError(404, "API-Endpunkt nicht gefunden.");
    if (request.method !== "GET" && request.method !== "HEAD") {
      throw new HttpError(405, "Diese Methode wird nicht unterstützt.");
    }
    await serveStatic(url.pathname, response);
  } catch (error) {
    if (response.headersSent) {
      response.destroy();
      return;
    }
    if (!(error instanceof HttpError)) console.error("Website request failed:", error.message);
    json(response, error instanceof HttpError ? error.status : 500, {
      error: error instanceof HttpError ? error.message : "Ein interner Fehler ist aufgetreten."
    });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Duopingo is available on port ${PORT}.`);
});
