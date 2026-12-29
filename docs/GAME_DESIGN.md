# Game design

## The heart of it
Clever kids beat silly grown-ups with things from around the house. Nobody is ever hurt. Burglars have **nerve** instead of health, gadgets deal **fluster** instead of damage, and a flustered burglar runs home yelling something ridiculous. Keep the humor warm, short and dry.

## The Bureau (added in version 6)
June and Theo run the Past-Bedtime Bureau, a secret club with one rule: grown-ups go to bed, so somebody has to stay up. June is Agent Zipper, Theo is Agent Crumbs, Biscuit is Agent Woof, and Mortimer becomes Agent Slippers after chapter 1. Notes signed "S." turn up all through the game. They are from Grandpa Walt, who was Agent Snooze, badge number 1. Percival Pristine was his partner in 1951.

House style: a crescent moon badge, silly acronyms that really do spell the word, and gadgets built only from things found around a house.

**The gadget rule:** one oversized household object you can name from across the room, doing one big silly move. If a design needs a second look to understand, start over. No piles of small parts.

| Gadget | The object | The move |
| --- | --- | --- |
| Sock Slinger | Leaf blower and mailing tube | Kicks back and fires |
| Marshmallow Toaster | Toaster | Lever drops, DING, up they go |
| Slime Soaker | Water blaster | Pumps, then sprays |
| Bubble Tuba | Garden hose tuba | The horn swells and blows |
| Popcorn Volcano | Science fair volcano | Rumbles and erupts |
| Tickle-in-the-Box | Jack-in-the-box | The head springs out on a coil |
| Firefly Jar | Pickle jar | Fireflies drift and glow |
| Plunger Fishing Rod | Fishing rod | Casts, hooks, reels |
| Pot Lid Monkey | Sock monkey | Crashes two lids |
| Blizzard Fridge | Fridge | The door flies open |
| Gumball Mixer | Kitchen mixer | Beaters spin up |
| Mama Duck | Rubber duck | A duckling marches out of the hatch |
| Lemonade Stand | Lemonade stand | Coins jump after each wave |
| Stapler Airways | Stapler | CHOMP |
| Yo-Yo Cycle | Bicycle fork and yo-yo | Rolls out and back on a string |
| The Hotline | Rotary telephone | Rings and rattles |
| Soda Straw Cannon | Paper cup and straw | Swells, squashes, sprays |
| Saturday Morning Zapper | Television | Sparks jump between the antennas |

 This is an original club. Keep it clear of names, numbers and gadgets from any existing show.

The six newest gadgets: the Plunger Fishing Rod drags burglars back, the Gumball Mixer speeds up as it cranks, the Yo-Yo Cycle hits on the way out and back, the Hotline boosts everything it connects, the Soda Straw Cannon soaks a straight line, and the Saturday Morning Zapper heats up and spots disguises.

## Characters
* **June**, inventor. Goggles, star pajamas, tool belt. Calm, bossy, brilliant.
* **Theo**, her little brother. Colander helmet, blanket cape. Head of snacks and goo.
* **Biscuit**, the dog. Red helmet. Brave for a biscuit.
* **Grandpa Walt**, technically in charge. Asleep throughout, including in the Living Room.
* **The Fumblewick Gang.** In nine years they have stolen one spoon, and it was theirs.
  * Big Gus, Wheels McSkid, Chef Swipe, The Great Fumblini, Snoozy Sal
  * **Mortimer Fumblewick**, the boss. Nobody ever let him into a pillow fort.

## Story
A blizzard, a sleeping grandpa, and the town's Toy Drive in the attic. The gang fails at each door and tries the next, so the kids fall back room by room to the fort. In the end Mortimer gets invited in, and the gang delivers the presents.

**Chapter 2.** Mortimer goes straight for one happy week. Then his mother arrives to take the gang back: Big Drip in the basement, Baron von Slush in the backyard, Triple Axel on the pond, Coach Crusher in the gym, the Plowman on Main Street, and Mother Fumblewick herself at the Toy Shop. She ends up mending the pillows.

**Chapter 3.** Percival Pristine collects toys and never plays with them. He hires every burglar the kids sent home and empties the town's toy boxes. The trail runs through Connie Ductor's train station, the Shusher's library, Duke Fudgington's candy factory, Long Larry's carnival and Tilda Tock's clock tower to the Museum of Never Played With. He is won over by a toy train and its first dent.

## How a battle works
Burglars walk the path. If one arrives, it steals pillows; at zero pillows the fort falls. Gears come from flustered burglars, cleared waves and calling waves early.

Each burglar asks a different question:

| Burglar | Problem | Answer |
| --- | --- | --- |
| Tiptoer, Raccoon | Crowds | Marshmallows, Pot Lid Monkey |
| Scooter | Speed | Goo, Bubbles |
| Cushion Guy | Padding shrinks every hit | Tickle-in-the-Box, Sleepy Monkey |
| Raincoat | Immune to goo | Socks, Bubbles |
| Potted Plant | Hidden until close | Firefly Jar |
| Balloonist | Floats over goo and ducks | Socks, Marshmallows |
| Coach | Speeds up friends | Aim at him early |
| Tunnel Tim | Digs under gadgets for a moment | Goo, or cover the whole path |
| Bubble Wrap Bob | Each hit only pops one bubble | Popcorn, sock gatling |
| Just One Tall Man | Splits into 3 raccoons | Splash behind him |

## Rewards
90% of pillows kept is 3 stars, half is 2, any win is 1. A Midnight win adds a moon worth 1 star. That makes 72 stars in all, and the workbench costs 36 to fill, so players choose what to improve and can swap any time.

## Upgrades
An gadget climbs 3 levels, then takes one of two final forms. Separately, at any time, Power (+20%), Speed (+15%) and Reach (+7%) can each be raised five notches. Prices are in `js/data/towers.js`.

## Look
Toy figures in a dollhouse at night: warm lamps against cold blue snow, rounded shapes, soft shadows. The 3D models are built by code in `js/art3d`. The original flat drawings in `js/art` are the backup for devices without 3D. On upright phones the room itself turns sideways so the board fills the screen.

## Adding a room
Waves and path go in `js/data/levels.js`, words in `js/data/story.js` (same order), the look in `js/art3d/rooms3d_more.js`, a song in `ROOM_SONG` (`js/data/music.js`) and room sounds in `js/core/audio.js`. Stars are saved by room number, so add new rooms at the end, or extend the move-over step in `js/core/save.js`.

## How the code is split
* `js/data` words and numbers, safe to edit
* `js/game/engine.js` the rules, with no drawing in it
* `js/game/view3d.js` the 3D drawing, which never changes the rules (`render.js` is the flat backup)
* `js/art` the artwork, `js/ui` menus and buttons, `js/core` saving and sound
