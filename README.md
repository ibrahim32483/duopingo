# Duopingo

Duopingo ist eine kostenlose Webseite zum Lernen von Sprachen.

Die aktuelle Version läuft unter:

**https://ibrahim32483.github.io/duopingo/**

## Was Duopingo bietet

- Verschiedene Sprachkurse
- Kleine Lektionen und Quiz
- Lernfortschritt und Rang
- Ein einfaches Benutzerprofil

Duopingo läuft direkt im Browser. Es gibt keine kostenpflichtige App und keine Veröffentlichung in App Stores.

## Webseite lokal starten

Du brauchst Node.js und npm.

```sh
npm install
npm start
```

Danach öffne in Deinem Browser:

```text
http://localhost:3000
```

## Projektstruktur

- `main.fx/` enthält die Webseite
- `main.fx/server.js` startet den lokalen Webserver
- `assets/` enthält Bilder und andere gemeinsame Dateien
- `.github/workflows/pages.yml` veröffentlicht die Webseite über GitHub Pages

## E-Mail-Bestätigung einrichten

Die E-Mail-Funktion ist optional. Wenn Du sie nutzen möchtest, lege diese Werte in einer lokalen `.env`-Datei oder in den Einstellungen Deines Hosting-Angebots fest:

- `RESEND_API_KEY`: Dein API-Key von Resend
- `EMAIL_FROM`: Deine verifizierte Absenderadresse
- `VERIFICATION_SECRET`: Ein langes, zufälliges eigenes Passwort

Du kannst auch [.env.example](.env.example) als Vorlage verwenden.

Beispiel für `EMAIL_FROM`:

```text
Duopingo <noreply@deine-domain.de>
```

Ohne diese Einstellungen kann die Webseite normal geöffnet werden. Nur der Versand von E-Mail-Bestätigungscodes funktioniert dann nicht.

## Speicherung

Benutzerinformationen und Lernstände werden im lokalen Speicher des Browsers gespeichert. Es gibt keine automatische Synchronisierung zwischen verschiedenen Geräten.

Eine laufende Lektion wird ebenfalls gespeichert. Nach dem Abmelden oder Schließen der Webseite wird beim nächsten Öffnen mit dem Konto dort weitergemacht, wo Du aufgehört hast.

Die freiwillige Werbe-E-Mail-Einwilligung wird ebenfalls nur lokal gespeichert. Aktuell werden über diese Einstellung keine Werbe-E-Mails versendet. Für echten Versand wird eine serverseitige Empfängerliste benötigt.
