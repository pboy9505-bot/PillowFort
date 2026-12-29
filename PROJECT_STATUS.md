# Project status

**Version 6.1.0** (December 28, 2026). Complete and playable from start to finish.

Read this file and `docs/GAME_DESIGN.md` before making a significant change.

## Roles
* **Creative director:** Phil. Ideas, characters, tone, final say.
* **Lead developer:** Claude. Builds, tests, fixes, and explains in plain language.

## Finished
* 18 rooms in 3 chapters of 6, 18 gadgets with 36 final forms, 31 burglars including 18 bosses, 3 helpers
* Story opening, before and after scenes for each room, and an ending
* Tutorial, handbook, workbench, settings, saving, music and sound
* 23 recorded songs, 4 sound styles, room ambience and a jukebox
* 44 achievements and a Trophy Shelf
* Upright phone, sideways phone, tablet and computer layouts

## How it was tested
* A robot player (`tools/bot.js`) won all 18 rooms on Cozy and Classic with no permanent upgrades, and all 18 on Midnight with workbench upgrades.
* Difficulty was measured by making burglars tougher until the robot lost. Room 1 can take about 2 times the toughness, room 6 about 1.4 and room 12 about 1.16. Chapter 3 rooms sit between about 1.1 and 1.2 even though the robot plays with every gadget.
* A robot that builds only 3 gadgets and never upgrades loses every room on Classic.
* The tutorial, every room's win screen, both endings, losing, saving, pausing, zooming, rotating the phone mid-battle and Sleepover mode were run in Chrome at phone and computer sizes.

## Known issues and limits
* Version 6 music and effects were checked by measuring them (loudness, balance, clean loops), not by a person listening. Tell the lead developer about any song or sound that is off.
* The music adds about 23 MB to the project. A player only downloads the songs they hear, about 1 MB each.
* Newly unlocked gadgets make some rooms a little easier than in version 5.
* The 3D version has not been measured on a real phone, or tried in Safari and Firefox. It lowers its own detail if a device is slow.
* Progress is saved per browser. It does not follow a player to another device, and clearing browser data erases it.
* Closing the page mid-battle loses that battle. Finished rooms are safe.
* iPhones with the silent switch on may play no sound.

## Ideas for later
* Chapter 4, if there is one
* Seasonal versions (summer campout, Halloween)
* Saving mid-battle

## Rules for changes
1. Raise the number in `js/version.js` and add an entry to `CHANGELOG.md`.
2. After changing prices, power or waves, run `node tools/bot.js` and compare with the notes above.
3. After changing a tune, run `tools/make_music.py`. After changing a sound recipe, run `tools/make_sounds.py`.
4. After changing a 3D model, run `tools/make_pictures.py` so the button art matches.
5. Never rename the save key in `js/core/save.js`, or players lose their progress.
