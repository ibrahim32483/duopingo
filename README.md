# Duopingo

Duopingo ist eine Sprachlern-Webseite mit Kursen, Lektionen, Quiz, Rang und Profil.

**Website:** https://ibrahim32483.github.io/duopingo/

## E-Mail-Bestätigung

Für den Versand der Bestätigungscodes müssen diese Umgebungsvariablen gesetzt werden:

- `RESEND_API_KEY`: API-Key aus dem Resend-Dashboard.
- `EMAIL_FROM`: Absenderadresse in Resend, zum Beispiel `Duopingo <noreply@deine-domain.de>`.
- `VERIFICATION_SECRET`: optionaler eigener Schlüssel zum Signieren der Verifizierungstokens.

Die Domain oder Adresse in `EMAIL_FROM` muss in Resend verifiziert sein. Beim lokalen Server können die Variablen über die Shell oder eine lokale Umgebung bereitgestellt werden.

## Android und iOS

Die bestehende Web-App wird mit Capacitor als native App gebündelt. Die Website und App nutzen weiterhin dieselben Dateien in `main.fx/`; Code-Anfragen der nativen App laufen über die bestehende Vercel-API unter `https://duopingo-brown.vercel.app`. Die konfigurierte Android-/iOS-App-ID lautet `com.ibrahim32483.duopingo`; vor der ersten Store-Veröffentlichung prüfen, ob sie verfügbar ist, da sie danach nicht mehr geändert werden sollte.

### Voraussetzungen

- Node.js 24 oder neuer und npm.
- Android: Android Studio mit Android SDK sowie ein Java/Gradle-fähiges Build-Setup.
- iOS: macOS mit Xcode. iOS-Simulator, Signierung und App-Store-Upload sind nur auf macOS möglich.

### Android lokal starten und bauen

```sh
npm install
npm run cap:sync
npm run cap:open:android
```

In Android Studio kannst du auf einem Emulator/Gerät testen und unter **Build → Build APK(s)** ein APK oder unter **Build → Generate Signed Bundle / APK** ein signiertes Play-Store-AAB erstellen. `npm run android:debug` erstellt ein Debug-APK; ein Release-AAB muss mit deinem privaten Upload-Key signiert werden. Schlüssel und Passwörter gehören nicht ins Repository.

### iOS lokal starten und bauen

Auf einem Mac:

```sh
npm install
npm run cap:sync
npm run cap:open:ios
```

Xcode öffnet das iOS-Projekt. Dort müssen ein Apple-Developer-Team und die passende Signierung eingerichtet werden; anschließend kannst du im Simulator testen oder ein signiertes Archiv für App Store Connect erstellen. Für beide Stores brauchst du außerdem ein Entwicklerkonto, Store-Metadaten, Datenschutzerklärung und die erforderlichen Datenschutz-/Datenverwendungsangaben.

### Icons, Splashscreen und Updates

Die nativen Projekte verwenden die Marke aus `assets/logo.svg`. Nach Änderungen an `main.fx/` oder Capacitor-Plugins `npm run cap:sync` ausführen. App-Icons und Splashscreens lassen sich bei Bedarf neu erzeugen:

```sh
npx --yes --package @capacitor/assets capacitor-assets generate --ios --android --assetPath assets --iconBackgroundColor '#0a2a58' --splashBackgroundColor '#05070b' --logoSplashTargetWidth 600
(cd main.fx && npx --yes --package @capacitor/assets capacitor-assets generate --pwa --assetPath ../assets --pwaManifestPath site.webmanifest)
```

Die App speichert Konten und Lernstände wie die Website weiterhin im lokalen Speicher des jeweiligen Geräts. Es gibt derzeit kein gemeinsames Konto-Backend zur Synchronisierung zwischen Geräten.
