# Duopingo

Duopingo ist eine Sprachlern-Webseite mit Kursen, Lektionen, Quiz, Rang und Profil.

**Website:** https://ibrahim32483.github.io/duopingo/

## E-Mail-Bestätigung

Für den Versand der Bestätigungscodes müssen diese Umgebungsvariablen gesetzt werden:

- `RESEND_API_KEY`: API-Key aus dem Resend-Dashboard.
- `EMAIL_FROM`: Absenderadresse in Resend, zum Beispiel `Duopingo <noreply@deine-domain.de>`.
- `VERIFICATION_SECRET`: optionaler eigener Schlüssel zum Signieren der Verifizierungstokens.

Die Domain oder Adresse in `EMAIL_FROM` muss in Resend verifiziert sein. Beim lokalen Server können die Variablen über die Shell oder eine lokale Umgebung bereitgestellt werden.
