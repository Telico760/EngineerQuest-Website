# Engineer Quest · War of the Hollow Throne

[Both games](https://telico760.github.io/EngineerQuest-Website/) · [World guide](https://telico760.github.io/EngineerQuest-Website/avarren.html) · [Studio journal](https://telico760.github.io/EngineerQuest-Website/journal.html) · [Art archive](https://telico760.github.io/EngineerQuest-Website/archive.html)

Two action RPGs share the world of Avarren. The public website hosts gameplay trailers, screenshots, story material and development updates. Both playtests are private.

| Game | Local players | Playtest | Trailer |
| --- | --- | --- | --- |
| [War of the Hollow Throne](https://telico760.github.io/EngineerQuest-Website/3d.html) | 1–2 with automatic split-screen | 3D campaign, 18 lineages, 12 classes and 24 subclasses | [42 seconds](https://telico760.github.io/EngineerQuest-Website/3d.html#trailer) |
| [The Sunken Roads](https://telico760.github.io/EngineerQuest-Website/2d.html) | 1–4 on one screen | 2.5D playtest 0.4.1, a connected road, two side dungeons and Night Vigils | [A Bed of Thorns · 38 seconds](https://telico760.github.io/EngineerQuest-Website/2d.html#trailer) |

[Three modes, separate saves](https://telico760.github.io/EngineerQuest-Website/journal.html#play-modes) is the 31 December PC update. Both games offer Solo, Local Multiplayer and Online Multiplayer. Each mode has separate saves and a Continue option. The host can invite one browser guest through Settings. The Gilded Oak and Dunlin’s upper market are the two meeting places. Quit game closes the PC playtest from the title screen.

[Player 2 in a browser](https://telico760.github.io/EngineerQuest-Website/journal.html#invite-a-friend) covers the private two-player streaming test. We verified both games on a single PC and checked the empty invitation page online separately. Cross-network gameplay is pending. Do not publish temporary join links, QR codes or personal session details here.

[Playtest 0.4](https://telico760.github.io/EngineerQuest-Website/journal.html#sunken-roads) extends The Drowned Vow with two dungeon branches, a return journey, area weather, original music and updated combat. The footage and gallery cover the opening chapter in 0.2.

[What comes next](https://telico760.github.io/EngineerQuest-Website/journal.html#plans) covers planned features. No release date has been announced.

## Editing the site

GitHub Pages publishes `docs/` on `main`. Keep navigation and asset links relative to the site folder. There’s no build step. Follow deployment in [Actions](https://github.com/Telico760/EngineerQuest-Website/actions).

| Files under `docs/` | Purpose |
| --- | --- |
| `index.html`, `3d.html`, `2d.html` | Shared entrance and each game’s story, trailer, gallery and controls |
| `portal.css`, `portal.js`, `paths.js` | Navigation, layouts, video players, transcript jumps, galleries and old bookmarks |
| `journal.html`, `avarren.html`, `realm.js`, `realm.css`, `codex.js` | Playtest notes, plans, earlier films, story, lineage studies and hero builder |
| `assets/films/`, `assets/games/` | 1080p H.264 / AAC videos, WebVTT captions, cover images and playtest stills |
| `assets/type/` | Local Cinzel and Source Sans 3 web fonts with the SIL Open Font License texts |
| `controls.html`, `controls.css`, `controls.js` | 3D controls, party hub, invitation steps and save help |
| `archive.html`, `site.js`, `chronicle.js`, `style.css`, `archive-update.css` | Older artwork, fitting room, historical roadmap and gallery |

Write plain-language comments beside code changes. Explain what each part does, why it exists and what the next editor must preserve. Use the same names for controls across the site and the two games.

Add dated changes to the journal. On the homepage, feature the latest shared update and one story per game. Keep older links working when shortening navigation. Keep playable features separate from plans. Match player counts, controls and equipment descriptions to each build. The 3D film includes staged in-engine shots. The illustrated film includes simulated controller input. Keep these notes with the videos.

For each new trailer, match the English captions and transcript. Timestamp buttons use cue starts in seconds. Update durations, poster, share cover, file size and direct MP4 links on both pages. Keep streaming videos seekable. For screenshots, provide short descriptions, large images and thumbnails. Preserve existing links to individual views.

### Earlier material

- [Wagon Rest](https://telico760.github.io/EngineerQuest-Website/journal.html?view=angle#wagon-rest) has seven matched pairs. The divider in `realm.js` clips the earlier frame.
- [In the field](https://telico760.github.io/EngineerQuest-Website/fieldbook.html?view=dwarf#compare) compares 35 views of portraits, landscape and combat. [On the road](https://telico760.github.io/EngineerQuest-Website/road.html?view=pull#compare) follows riding, weapons, encounters and the Atlas. Use each page’s matching script, stylesheet and image directory. Keep paired frames aligned.
- The [hero builder](https://telico760.github.io/EngineerQuest-Website/avarren.html#origins) explores 4,320 story paths without touching saves. Shared links encode origin, lineage, allegiance, class and subclass by index. Preserve the order of the lists. Any lineage can choose any faction.
- The world guide uses the original nine paired studies and 18 scout kits. Optional costume studies load on selection. The [portrait archive](https://telico760.github.io/EngineerQuest-Website/archive.html?lineage=human#portraits) pairs earlier art with The Last Window. The Human reference is the green-and-gold Atelier sheet. Keep the retired version excluded.
- Earlier films and captions stay available in the journal and world guide.

## Reviewing changes

Start a local server at the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the site](http://127.0.0.1:8000/) at phone and desktop widths.

1. Reach both games from the header and landing page. Check the menu with keyboard, touch and Escape. Main links and videos should remain accessible without JavaScript.
   Follow the latest update to the journal and take each meeting point back to the correct game. Confirm that captions and release status still describe the build shown.
2. Play both films from the homepage. Check the titles, downloads and captions. Closing the viewer should stop sound. Test timestamps and seeking to the end on each game page.
3. Use thumbnails, swipe, arrows, Home and End. Refresh the [split view](http://127.0.0.1:8000/3d.html?shot=divide#screenshots) and the [party fight](http://127.0.0.1:8000/2d.html?shot=challenge#screenshots). Open full-size images and outfit details.
4. Reopen [a hero](http://127.0.0.1:8000/?hero=1-9-2-19-1#origins), [a comparison](http://127.0.0.1:8000/?view=face#wagon-rest) and [the fitting room](http://127.0.0.1:8000/#fitting). Test the earlier films, class picker, art gallery and comparison controls.
5. Check the explicit publication list in `.gitignore` and the staged files. Keep game code, builds, private sheets, unpublished outcomes, raw recordings, production sources, saves and credentials outside this repository. After deployment, visit the public pages and seek through both trailers while signed out.
