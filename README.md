# War of the Hollow Throne · Engineer Quest

[Explore Avarren](https://telico760.github.io/EngineerQuest-Website/) · [Character art](https://telico760.github.io/EngineerQuest-Website/#races) · [Preview a hero](https://telico760.github.io/EngineerQuest-Website/#origins) · [Development journal](https://telico760.github.io/EngineerQuest-Website/#journal) · [Historical playtests](https://telico760.github.io/EngineerQuest-Website/archive.html)

An open-world dark fantasy MMORPG in development. The site presents the opening of the campaign, a 36-second concept film with English captions, multi-view art studies, faction and guild choices, and the first regions. A shared hero link describes a possible character. It creates no game save. Earlier game footage and historical milestones remain in the archive.

## Review locally

From the website repository root, run the following command.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [localhost](http://127.0.0.1:8000/). Review on a desktop and a narrow screen.

1. Start the trailer, turn English captions on or off and close it with Escape. Audio should stop when the dialog closes.
2. Compare original outfits, travel outfits and the scout kit. Underwear studies must load only when selected on a supported race. Choose a race, switch to the hero builder and confirm the matching race. Open a full-size sheet.
3. Change origin, class, specialization and faction. Share a path and reopen the copied URL. If clipboard access is unavailable, the link appears beside the controls.
4. Open a guild contract, the timeline and the field notes. Confirm the archive is reachable and old links such as [the fitting room](http://127.0.0.1:8000/#fitting) redirect to their historical sections.

## Content boundaries

- The current page uses `docs/index.html`, `realm.css`, `realm.js` and `codex.js`. Keep roster and option order stable. Existing shared links encode origin, race, faction, class and subclass by index. The 18 races, 40 class-specific branches, three factions and two origins yield 4,320 previews.
- Nine original paired `docs/assets/atelier-*.webp` plates are the default for their respective races. In `docs/assets/lineage/`, paired travel outfits use `art-` and scout kits use `scout-` for all 18 races. The eight optional adult underwear studies use `regalia-`. Use lowercase race filenames, and update the two availability lists in `realm.js` when adding sheets. Changing race always resets to the original or travel outfit.
- The historical site in `docs/archive.html` retains its own chronology, media, styles and interactions. Its old setting, trailer and plans predate Avarren.
- This repository is public. Keep private campaign outcomes, game code, original production files, credentials, raw recordings and account data outside it. Review the explicit file exceptions in `.gitignore` when adding web-ready media.

## Publication

GitHub Pages serves `docs/` after changes reach `main`. Check [Actions](https://github.com/Telico760/EngineerQuest-Website/actions) for publishing status. No build step or API key is required. There is no public game download here.
