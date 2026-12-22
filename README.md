# Engineer Quest · War of the Hollow Throne

[Explore Avarren](https://telico760.github.io/EngineerQuest-Website/) · [Create a hero preview](https://telico760.github.io/EngineerQuest-Website/#origins) · [Development journal](https://telico760.github.io/EngineerQuest-Website/#journal) · [Earlier playtest archive](https://telico760.github.io/EngineerQuest-Website/archive.html)

A public story proposal for a fantasy RPG. The illustrations and six-panel board show art direction. The character preview combines two origins, eighteen races, forty specializations and three factions. The historical trailer and gallery describe earlier work. There is no downloadable game here.

## Publishing

GitHub Pages publishes `docs/` automatically after pushes to `main`. Check [Actions](https://github.com/Telico760/EngineerQuest-Website/actions) for the status. No build step or API key is required.

- Edit the current landing page in `docs/index.html`, `realm.css`, and `realm.js`. The public combination data in `codex.js` comes from an approved subset of writing. Preserve array order for existing shared character links.
- The previous site lives in `docs/archive.html` with its own styles, chronology and interactions. Keep the legacy anchor redirects and relative paths.
- Preview with `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs`, then open [localhost](http://127.0.0.1:8000/). Try a shared path and the archive on a phone-width screen.
- Everything committed here is public. Keep the game, source art, research, endings, account data and internal documents outside this repository. Only add reviewed web files to the explicit exceptions in `.gitignore`.
