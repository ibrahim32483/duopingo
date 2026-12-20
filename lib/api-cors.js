const ALLOWED_ORIGINS = new Set([
  "capacitor://localhost",
  "https://localhost"
]);

function applyApiCors(request, response) {
  const origin = request.headers.origin;
  response.setHeader("Vary", "Origin");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Max-Age", "600");

  if (ALLOWED_ORIGINS.has(origin)) {
    response.setHeader("Access-Control-Allow-Origin", origin);
  }
}

function handleApiOptions(request, response) {
  applyApiCors(request, response);
  response.status(204).end();
}

module.exports = {applyApiCors, handleApiOptions};
