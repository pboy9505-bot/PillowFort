# Project status

**Version 3.0.0** (December 26, 2026). Complete and playable from start to finish.

Read this file and `docs/GAME_DESIGN.md` before making a significant change.

## Roles
* **Creative director:** Phil. Ideas, characters, tone, final say.
* **Lead developer:** Claude. Builds, tests, fixes, and explains in plain language.

## Finished
* 8 rooms in 2 chapters, 12 inventions with 24 final forms, 19 burglars including 8 bosses, 3 helpers
* Story opening, before and after scenes for each room, and an ending
* Tutorial, notebook, workbench, settings, saving, music and sound
* 12 songs, 3 sound styles, room ambience and a jukebox
* 34 achievements and a Trophy Shelf
* Upright phone, sideways phone, tablet and computer layouts

## How it was tested
* A robot player (`tools/bot.js`) won all 8 rooms on Cozy and Classic with no permanent upgrades. On Midnight with workbench upgrades it won every room except The Living Room.
* A robot that builds only 3 gadgets and never upgrades loses every room on Classic.
* The tutorial, every room's win screen, both endings, losing, saving, pausing, zooming, rotating the phone mid-battle and Sleepover mode were run in Chrome at phone and computer sizes.

## Known issues and limits
* The 3D version has not been measured on a real phone, or tried in Safari and Firefox. It lowers its own detail if a device is slow.
* Progress is saved per browser. It does not follow a player to another device, and clearing browser data erases it.
* Closing the page mid-battle loses that battle. Finished rooms are safe.
* iPhones with the silent switch on may play no sound.

## Ideas for later
* Chapter 3 (school gym, town square)
* Seasonal versions (summer campout, Halloween)
* Saving mid-battle

## Rules for changes
1. Raise the number in `js/version.js` and add an entry to `CHANGELOG.md`.
2. After changing prices, power or waves, run `node tools/bot.js` and compare with the notes above.
3. After changing a 3D model, run `tools/make_pictures.py` so the button art matches.
4. Never rename the save key in `js/core/save.js`, or players lose their progress.
