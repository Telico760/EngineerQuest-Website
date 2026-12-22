# Engineer Quest · Chronicles of the Core

[Visit the website](https://telico760.github.io/EngineerQuest-Website/) · [Character gallery](https://telico760.github.io/EngineerQuest-Website/#fitting) · [Development roadmap](https://telico760.github.io/EngineerQuest-Website/#roadmap)

This repository hosts the public website for Engineer Quest, a fantasy action RPG in development. The character gallery labels artwork, prototype footage and playtest captures separately.

## Publishing changes

GitHub Pages publishes the `docs/` directory after pushes to `main`. No local build is required. Open **Actions** to check the Pages deployment.

- Update the development log and roadmap in `docs/chronicle.js`.
- Edit page structure in `docs/index.html`, styling in `docs/style.css` and interactions in `docs/site.js`.
- Use relative links so the site works under `/EngineerQuest-Website/`.
- Keep the public web trailer, poster and captions in sync. Add a specific filename to `.gitignore` as an exception when approving new web media.

Everything committed to this repository is public, including files outside the Pages directory. Keep game files, original artwork, internal notes and unapproved media out of this repository.

## Local preview

Run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` from this repository and visit [the local site](http://127.0.0.1:8000/).
