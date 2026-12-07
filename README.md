# NightShadow's Dungeon Helper

A static web application to support Dungeon Masters and players running HeroQuest campaigns.

## Structure

- `index.html` — Campaign Portal
- `dm.html` — HeroQuest GM Console (quest maps, audio/music control, hero trackers, room descriptions)
- `player.html` — Player Display
- `barbarian.html`, `dwarf.html`, `elf.html`, `wizard.html` — Individual hero views
- `Music/` — Custom ambient music and one-shot leitmotifs (see `Music/README.txt`)
- `SFX/` — Custom sound effects (see `SFX/README.txt`)

## Usage

This is a self-contained static web app with no build step required.

- **Local preview:** Serve the folder with any static HTTP server, for example:
  ```bash
  python3 -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.
- **Deployment:** Deploy the project folder directly to any static host (such as Netlify or GitHub Pages).
