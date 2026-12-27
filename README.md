# MeisterPilot Elektro

Kostenlose, browserbasierte Vorbereitung auf die Elektrotechnikermeisterprüfung.

## Funktionen

- 10 Lektionen mit 30 Übungen
- Wissenschaftlicher Rechner und Elektro-Formelrechner
- Lernfortschritt und Wiederholungen, lokal im Browser gespeichert
- JSON-Export/-Import des Lernstands und zusätzlicher Lerninhalte
- Installierbare PWA mit Offline-Unterstützung bei HTTPS-Bereitstellung

## Veröffentlichen via GitHub Pages

1. Erstelle ein neues, **öffentliches** Repository `meisterpilot-elektro` (ohne README/License/.gitignore, damit es zunächst leer ist).
2. Lade die **Dateien im Stammverzeichnis dieses Ordners** in den Stamm des Repositories hoch (nicht nur die ZIP-Datei und nicht den Ordner selbst).
3. GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**. Wähle **main** und **/(root)** und speichere.
4. Nutze danach den von GitHub unter Pages angegebenen Link. Auf Android in Chrome „Zum Startbildschirm hinzufügen“ / „App installieren“.

Die GitHub-Pages-Website ist öffentlich. Der persönliche Lernfortschritt liegt jedoch ausschließlich auf dem jeweiligen Gerät im Browser (localStorage); Änderungen/Browserdatenlöschung können den Stand entfernen. **Regelmäßig im Menü Wissen den Fortschritt exportieren.**

## Aktualisieren

Für spätere neue Lektionen `content.js` bzw. andere App-Dateien versioniert aktualisieren oder im Menü Wissen neue Lektionen als validiertes JSON importieren. App-Updates per GitHub Pages ersetzen nicht automatisch lokale JSON-Importe anderer Geräte. Das Programm hat **noch keine** automatische ChatGPT-Synchronisierung.

## Sicherheit

Die Lerninhalte ersetzen keine aktuell gültigen Normtexte oder eigenverantwortliche Ausführung und Prüfung in realen Anlagen. Normenänderungen sind anhand offizieller Quellen nachzuführen.