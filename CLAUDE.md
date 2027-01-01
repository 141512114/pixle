# pixle

Tägliches Emoji-Rätsel im Browser. Angular 22 (Standalone, Signals, ohne zone.js) mit zwei Apps: Spiel (`projects/pixle-game`) und Landingpage (`projects/pixle-landing`), gemeinsamer Code in `local/`.

## Befehle

- Einrichten: `npm ci`
- Starten: `npx ng serve pixle-game` oder `npx ng serve pixle-landing` → http://localhost:4200. Für beide zugleich bei einer `--port 4201` angeben. `npm start` ohne Projektnamen bricht ab.
- Tests (Vitest): `npm test` für beide Apps, einzeln `npx ng test pixle-game --watch=false`. Vor jedem Commit grün.
- Bauen: `npm run build pixle-game` und `npm run build pixle-landing`, beides prüft auch die CI.

## Regeln

- Jeder Push auf `master` veröffentlicht das Spiel auf GitHub Pages unter `/pixle/`. Die Landingpage wird nicht veröffentlicht.
- Keine root-relativen `url("/…")` im CSS, sie brechen unter `/pixle/`.
- Der Tag ist der Seed: Änderungen an Mustern oder an der Reihenfolge der Zufallsaufrufe im `pixle-generator` ändern das Rätsel des laufenden Tages.

## Projektwissen

Specs, Pläne, Entscheidungen und bekannte Fallstricke liegen im Obsidian-Vault, nicht in diesem Repo. Beim Sitzungsstart lädt ein Hook den aktuellen Stand und die globalen Git-Regeln.
