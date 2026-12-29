# Operation: Pillow Fort

A free tower defense game that runs in any web browser. A secret club of kids who stay up past bedtime, gadgets made of junk and duct tape, and a gang of very bad burglars.

![Operation: Pillow Fort](assets/cover.png)

* 18 rooms in 3 chapters and 305 waves, all in 3D, each room ending in its own boss
* 18 homemade gadgets, each with 3 levels, 2 final forms and its own upgrade dials
* 31 different burglars. Nobody gets hurt; they get flustered and run home
* 3 helpers, 3 difficulties, star rewards, permanent upgrades and an endless Sleepover mode
* 23 original songs played on real sampled instruments, 4 sound effect styles and a jukebox
* 44 achievements, including a few secrets
* A short picture-book story and a guided tutorial
* Plays on phones (upright or sideways), tablets and computers

**Play it:** https://pboy9505-bot.github.io/PillowFort/

## Turning the web page on (one time only)

In this repository go to **Settings**, then **Pages**. Under **Branch** choose `main` and `/ (root)`, then press **Save**. The game is live a minute or two later at the address above.

**To update later:** choose **Add file**, then **Upload files**, and drag in the changed files. If you still see the old version, reload the page or wait a few minutes.

**To play without the internet:** double-click `index.html`.

## Where things are

| I want to change... | Open this file |
| --- | --- |
| Any words in the story | `js/data/story.js` |
| Gadget prices, power, names | `js/data/towers.js` |
| Burglar toughness, speed, jokes | `js/data/enemies.js` |
| Room layouts and waves | `js/data/levels.js` |
| Tunes | `js/data/music.js` (then `tools/make_music.py`) |
| How the gadgets look and move | `js/art3d/gadgets_club.js` |
| Achievements | `js/data/achievements.js` |
| Colors and buttons | `css/style.css` |

See `PROJECT_STATUS.md` for current progress and `docs/GAME_DESIGN.md` for how it all fits together.

The font is Grandstander, used under the Open Font License (`assets/FONT_LICENSE.txt`). 3D drawing uses three.js (MIT license, `js/lib/THREE_LICENSE.txt`). All artwork, characters and tunes are original.

The songs are played with the FluidR3 GM soundfont by Frank Wen (MIT license). The Garage Built sound effects are mixed from public domain (CC0) recordings by Kenney (kenney.nl) and contributors to OpenGameArt and Freesound, collected in the `game-sound-effects` package. See `assets/AUDIO_CREDITS.txt`.
