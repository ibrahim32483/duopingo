const {createHmac, timingSafeEqual} = require("node:crypto");
const {applyApiCors, handleApiOptions} = require("../lib/api-cors");

function json(response, status, body) {
  response.status(status).setHeader("Cache-Control", "no-store").json(body);
}

function sign(value, secret) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

module.exports = async function handler(request, response) {
  if (request.method === "OPTIONS") return handleApiOptions(request, response);
  applyApiCors(request, response);
  if (request.method !== "POST") return json(response, 405, {error: "Diese Methode wird nicht unterstützt."});

  const {email, code, verificationToken} = request.body || {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim()) || !/^\d{6}$/.test(String(code || ""))) {
    return json(response, 400, {error: "E-Mail oder Code ist ungültig."});
  }
  if (typeof verificationToken !== "string") {
    return json(response, 400, {error: "Bitte fordere zuerst einen neuen Code an."});
  }

  const apiKey = process.env.RESEND_API_KEY;
  const secret = process.env.VERIFICATION_SECRET || apiKey;
  if (!secret) return json(response, 503, {error: "Der E-Mail-Versand ist noch nicht eingerichtet."});

  const parts = verificationToken.split(".");
  if (parts.length !== 2) return json(response, 400, {error: "Der Code ist ungültig oder abgelaufen."});
  const [payload, signature] = parts;
  const expectedSignature = sign(payload, secret);
  const supplied = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return json(response, 400, {error: "Der Code ist ungültig oder abgelaufen."});
  }

  let data;
  try {
    data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return json(response, 400, {error: "Der Code ist ungültig oder abgelaufen."});
  }
  if (data.expiresAt <= Date.now()) {
    return json(response, 400, {error: "Der Code ist abgelaufen. Bitte fordere einen neuen an."});
  }
  if (data.email !== String(email).trim().toLowerCase()) {
    return json(response, 400, {error: "Der Code gehört zu einer anderen E-Mail-Adresse."});
  }

  const actual = createHmac("sha256", secret).update(`${data.email}:${String(code).trim()}`).digest("base64url");
  const actualBuffer = Buffer.from(actual);
  const expectedCodeBuffer = Buffer.from(data.codeDigest);
  if (actualBuffer.length !== expectedCodeBuffer.length || !timingSafeEqual(actualBuffer, expectedCodeBuffer)) {
    return json(response, 400, {error: "Der Code stimmt nicht. Bitte überprüfe deine E-Mail."});
  }

  return json(response, 200, {ok: true, verified: true});
}
