# Operation: Pillow Fort

A free tower defense game that runs in any web browser. Two kids, one dog, a snowstorm, and a gang of very bad burglars.

![Operation: Pillow Fort](assets/cover.png)

* 5 rooms and 58 waves, all in 3D, each room ending in its own boss
* 8 kid inventions, each with 3 levels, 2 final forms, and separate Power, Speed and Reach upgrades
* 14 different burglars. Nobody gets hurt; they get flustered and run home
* 3 helpers, 3 difficulties, star rewards, permanent upgrades and an endless Sleepover mode
* 12 original songs, 3 sound effect styles and a jukebox
* 29 achievements, including a few secrets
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
| Invention prices, power, names | `js/data/towers.js` |
| Burglar toughness, speed, jokes | `js/data/enemies.js` |
| Room layouts and waves | `js/data/levels.js` |
| Songs | `js/data/music.js` |
| Achievements | `js/data/achievements.js` |
| Colors and buttons | `css/style.css` |

See `PROJECT_STATUS.md` for current progress and `docs/GAME_DESIGN.md` for how it all fits together.

The font is Grandstander, used under the Open Font License (`assets/FONT_LICENSE.txt`). 3D drawing uses three.js (MIT license, `js/lib/THREE_LICENSE.txt`). All artwork, music and sounds are original and made by the game's own code.
