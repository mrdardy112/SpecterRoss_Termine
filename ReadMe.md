# Discord Terminbot

Ein Discord-Bot mit Slash-Command, Modal, Embed und Buttons für Termine zwischen Spielern und Teamlern — ohne Tickets.

## Funktionen
- `/termin` öffnet ein Formular für Grund, Datum und Uhrzeit.
- Der Bot postet den Termin automatisch in einen festen Kanal.
- Teamler können den Termin per Button annehmen.
- Danach wird der Eintrag als `zugewiesen` markiert.
- Der zuständige Teamler kann den Termin später als `erledigt` setzen.
- `/termine` zeigt eine Übersicht der offenen und zugewiesenen Termine.

## Struktur des Eintrags
- Spieler
- Grund
- Datum
- Uhrzeit
- Teamler
- Status

## Installation
1. Node.js 20+ installieren.
2. Projektordner öffnen.
3. Abhängigkeiten installieren:
   ```bash
   npm install
   ```
4. `.env.example` nach `.env` kopieren.
5. Werte in `.env` eintragen:
   - `DISCORD_TOKEN`
   - `CLIENT_ID`
   - `GUILD_ID`
   - `TERMINE_CHANNEL_ID`
   - `TEAM_ROLE_ID`
6. Slash-Commands deployen:
   ```bash
   npm run deploy
   ```
7. Bot starten:
   ```bash
   npm start
   ```

## Benutzung
- Spieler: `/termin`
- Teamler: Button `Termin annehmen`
- Teamler: Button `Erledigt`
- Übersicht: `/termine`

## Hinweise
- Datum und Uhrzeit werden aktuell als Text gespeichert, damit du flexibel bleibst.
- Wenn du willst, kannst du als Nächstes Validation für `TT.MM.JJJJ` und `HH:MM` einbauen.
- Du kannst auch eine MySQL-Version statt SQLite bauen, falls der Bot auf mehreren Systemen laufen soll.
- Für Produktionsbetrieb solltest du Fehlerlogging und Rechteprüfungen noch erweitern.