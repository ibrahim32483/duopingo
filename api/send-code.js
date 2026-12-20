const {createHmac, randomInt, randomBytes} = require("node:crypto");
const {applyApiCors, handleApiOptions} = require("../lib/api-cors");

function json(response, status, body) {
  response.status(status).setHeader("Cache-Control", "no-store").json(body);
}

function sign(value, secret) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function normalizedEmail(value) {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

function normalizedSender(value) {
  if (typeof value !== "string") return null;
  const sender = value.trim();
  if (!sender || /[\r\n]/.test(sender)) return null;

  const match = sender.match(/(?:^|<)([^<>\s]+@[^<>\s]+\.[^<>\s]+)>?$/);
  if (!match) return null;

  return sender;
}

module.exports = async function handler(request, response) {
  if (request.method === "OPTIONS") return handleApiOptions(request, response);
  applyApiCors(request, response);
  if (request.method !== "POST") return json(response, 405, {error: "Diese Methode wird nicht unterstützt."});

  const email = normalizedEmail(request.body?.email);
  if (!email) return json(response, 400, {error: "Bitte gib eine gültige E-Mail-Adresse ein."});

  const apiKey = process.env.RESEND_API_KEY;
  const from = normalizedSender(process.env.EMAIL_FROM);
  if (!apiKey) {
    return json(response, 503, {error: "Der E-Mail-Versand ist noch nicht eingerichtet."});
  }
  if (!from) {
    return json(response, 503, {error: "Der E-Mail-Absender ist ungültig. Bitte prüfe EMAIL_FROM."});
  }

  const secret = process.env.VERIFICATION_SECRET || apiKey;
  const code = String(randomInt(0, 1000000)).padStart(6, "0");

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
        text: `Dein Duopingo-Bestätigungscode lautet: ${code}\n\nDer Code ist 10 Minuten gültig.`,
        html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:32px;background:#05070b;color:#edf4ff;border-radius:20px"><h1 style="color:#69a0ff">Duopingo</h1><p>Dein Bestätigungscode lautet:</p><p style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#69a0ff">${code}</p><p>Der Code ist 10 Minuten gültig.</p><p style="color:#92a2b8">Duopingo – Learn something new every day.</p></div>`
      })
    });
  } catch {
    return json(response, 502, {error: "Der Code konnte nicht versendet werden. Bitte versuche es erneut."});
  }

  if (!resendResponse.ok) {
    let resendError = "";
    try {
      const details = await resendResponse.json();
      resendError = details?.message || details?.error || "";
    } catch {}
    console.error(`Resend rejected an email request (HTTP ${resendResponse.status})${resendError ? `: ${resendError}` : "."}`);
    return json(response, 502, {error: "Der Code konnte nicht versendet werden. Bitte prüfe den Resend-Absender."});
  }

  const expiresAt = Date.now() + 10 * 60 * 1000;
  const nonce = randomBytes(18).toString("base64url");
  const codeDigest = createHmac("sha256", secret).update(`${email}:${code}`).digest("base64url");
  const payload = Buffer.from(JSON.stringify({email, expiresAt, nonce, codeDigest}), "utf8").toString("base64url");
  const verificationToken = `${payload}.${sign(payload, secret)}`;

  return json(response, 200, {ok: true, verificationToken, message: "Der Code wurde versendet."});
}
