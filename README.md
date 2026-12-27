# War of the Hollow Throne · Engineer Quest

[On the road](https://telico760.github.io/EngineerQuest-Website/road.html) compares Avarren Light with the Longbow playtest. The views cover Rowan, the Ranger, Monk and the fight at the gate, 24 examples spanning all 18 races, 12 classes and 24 specializations, residents, enemies, wildlife and the Atlas. Try the [route through Greywind Mill](https://telico760.github.io/EngineerQuest-Website/road.html#begin), [the gate](https://telico760.github.io/EngineerQuest-Website/road.html?view=pull#compare) and [Rowan’s controls](https://telico760.github.io/EngineerQuest-Website/controls.html#riding). The campaign is single-player. The website’s planned class list extends beyond this playable roster.

Maintain this journal in `docs/road.html`, `road.css`, `road.js` and `assets/road/`. Keep earlier studies available. Open a shared view, change specialization and compare Pair and Slider on a phone and desktop. Check the silent clip and use keyboard arrows on the divider. The class portraits, NPC and gate shots are staged game scenes. Selectors in the hero builder describe the design proposal. They are independent of saves.

[In the field](https://telico760.github.io/EngineerQuest-Website/fieldbook.html) compares Wagon Rest with Avarren Light in 35 matched pairs. See the [dwarf in play](https://telico760.github.io/EngineerQuest-Website/fieldbook.html?view=dwarf#compare), [Mirror Tarn](https://telico760.github.io/EngineerQuest-Website/fieldbook.html?view=lake#compare), [Fireball](https://telico760.github.io/EngineerQuest-Website/fieldbook.html?view=mage-43#compare) and the [silent slow-motion study](https://telico760.github.io/EngineerQuest-Website/fieldbook.html#motion). The comparison includes all 18 male field portraits and selected fitting room and Sable views.

[Explore Avarren](https://telico760.github.io/EngineerQuest-Website/) · [Character art](https://telico760.github.io/EngineerQuest-Website/#races) · [Preview a hero](https://telico760.github.io/EngineerQuest-Website/#origins) · [Development journal](https://telico760.github.io/EngineerQuest-Website/#journal) · [Art archive](https://telico760.github.io/EngineerQuest-Website/archive.html)

[Wagon Rest](https://telico760.github.io/EngineerQuest-Website/#wagon-rest) pairs the original Human design with seven matched views from the private build. Compare the [traveler’s face](https://telico760.github.io/EngineerQuest-Website/?view=face#wagon-rest), [field outfit](https://telico760.github.io/EngineerQuest-Website/?view=body#wagon-rest) or [wagon tracks](https://telico760.github.io/EngineerQuest-Website/?view=track#wagon-rest). The art study and The Last Window film show different stages of development.

[The Last Window](https://telico760.github.io/EngineerQuest-Website/#playtest) is the 26 December 2026 public preview of the private Linux playtest. Watch staged gameplay on the Sable Coast, meet [36 playable characters](https://telico760.github.io/EngineerQuest-Website/archive.html#portraits) and use the [field guide](https://telico760.github.io/EngineerQuest-Website/controls.html) to explore the controls and equipment of twelve classes. The campaign is currently single-player. Multiplayer and a persistent shared world are long-term plans.

The illustrated prologue tells the story of the siege. The game opens after the wagon escape, in Dunlin or Redoubt. The website’s hero builder explores possible story paths and does not create an in-game save.

## Review locally

From the website repository root, run the following command.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [localhost](http://127.0.0.1:8000/). Review on a desktop and a narrow screen.

1. Open Watch gameplay. Check the preview, English captions and direct link. Close with Escape. Open the illustrated prologue under Story, then switch back. Each film should have its own poster, captions and link. Closing the player should stop the sound. Check the four screenshot buttons and their full-size links.
2. Compare original outfits, travel outfits and the scout kit. Underwear studies must load only when selected on a supported race. Choose a race, switch to the hero builder and confirm the matching race. Open a full-size sheet.
3. Change origin, class, specialization and faction. Share a path and reopen the copied URL. If clipboard access is unavailable, the link appears beside the controls.
4. Open a guild contract, the timeline and the field notes. Confirm the archive is reachable and old links such as [the fitting room](http://127.0.0.1:8000/#fitting) open the intended sections.
5. In the archive, compare the 18 pairs in The Last Window with their original artwork. Test previous and next at both ends and reopen a [shared comparison](https://telico760.github.io/EngineerQuest-Website/archive.html?lineage=human#portraits) on a phone. The nine original Atelier sheets and nine travel sheets have their own full-size links. Switch character, costume and pose in the earlier fitting room. Open all three gallery categories. Use the arrow keys to move between frames. Escape closes the viewer.
6. Open the field guide. Check the full-size Xbox layout. Select Mage and verify that RB, LB and Y correspond to Arc Bolt, Fireball and Arc Volley.
7. At Wagon Rest, drag the divider to both edges and try the arrow keys, Home and End. Switch among all seven cameras and check the full frames. Reopen a shared view on a phone.

## Preview media

- `docs/assets/wagon-rest/` holds matched before and after images from the same camera. The divider clips the earlier frame. Keep the framing, resolution and camera consistent across each pair. Only use reviewed web copies. The original Human design links to the existing Atelier sheet.

- In `docs/assets/last-window/`, `preview.mp4` is a 36-second web edit of staged game footage. H.264 video at 1280 × 720, 24 fps, stereo AAC and a front-loaded MP4 index allow progressive playback. `preview.en.vtt` describes the sound and action. The pier was recorded before the final walking-route fix. Timing reflects the edit. Measure frame times in the game.
- `city.webp`, `cart.webp`, `seal.webp`, `snow.webp` and `pier.webp` are in-engine screenshots. The 18 plates in `pairs/` present adult characters from the playable roster in consistent lighting. The 36 choices share nine pairs of underlying rigs. Edit the display order in `chronicle.js`. The archive’s older fitting room documents earlier development.
- Update the playtest feature in `index.html`, screenshot descriptions in `realm.js` and the gallery, dated milestones and roadmap in `chronicle.js` together. Keep direct links and captions working for both films. Serve only publication copies from this repository.

## Content boundaries

- The comparison in `docs/fieldbook.html` uses `fieldbook.js`, `fieldbook.css`, the existing roster in `chronicle.js` and only reviewed web exports in `assets/fieldbook/`. Keep each earlier and later capture at identical framing and resolution. Check all three sections, the link to the selected view, full images and both sides of the clip on wide and narrow screens. Preserve the older Wagon Rest slider and The Last Window gallery as historical records.

- The current page uses `docs/index.html`, `realm.css`, `realm.js` and `codex.js`. Keep roster and option order stable. Existing shared links encode origin, race, faction, class and subclass by index. The 18 races, 40 class-specific branches, three factions and two origins yield 4,320 previews.
- Nine original paired `docs/assets/atelier-*.webp` plates are the default for their respective races. In `docs/assets/lineage/`, paired travel outfits use `art-` and scout kits use `scout-` for all 18 races. The eight optional adult underwear studies use `regalia-`. Use lowercase race filenames, and update the two availability lists in `realm.js` when adding sheets. Changing race always resets to the original or travel outfit.
- The studio archive in `docs/archive.html` uses `chronicle.js`, `site.js`, `style.css` and `archive-update.css`. Keep playtest captures separate from concept images. The controller guide in `docs/controls.html` uses `controls.js`, `controls.css` and the original vector drawing `assets/market-controls.svg`. Update the class table whenever starting actions change.
- The original concept film features an AI-generated orchestral score and a throne illustration. The score starts with solo cello. The poster, English captions and 36-second film use the `avarren-` prefix.
- This repository is public. Keep private campaign outcomes, game code, original production files, credentials, raw recordings and account data outside it. Review the explicit file exceptions in `.gitignore` when adding web-ready media.

## Publication

GitHub Pages serves `docs/` after changes reach `main`. Check [Actions](https://github.com/Telico760/EngineerQuest-Website/actions) for publishing status. No build step or API key is required. There is no public game download here.
