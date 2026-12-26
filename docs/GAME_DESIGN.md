# Game design

## The heart of it
Clever kids beat silly grown-ups with things from around the house. Nobody is ever hurt. Burglars have **nerve** instead of health, inventions deal **fluster** instead of damage, and a flustered burglar runs home yelling something ridiculous. Keep the humor warm, short and dry.

## Characters
* **June**, inventor. Goggles, star pajamas, tool belt. Calm, bossy, brilliant.
* **Theo**, her little brother. Colander helmet, blanket cape. Head of snacks and goo.
* **Biscuit**, the dog. Red helmet. Brave for a biscuit.
* **Grandpa Walt**, technically in charge. Asleep throughout, including in the Living Room.
* **The Fumblewick Gang.** In nine years they have stolen one spoon, and it was theirs.
  * Big Gus, Wheels McSkid, Chef Swipe, The Great Fumblini
  * **Mortimer Fumblewick**, the boss. Nobody ever let him into a pillow fort.

## Story
A blizzard, a sleeping grandpa, and the town's Toy Drive in the attic. The gang fails at each door and tries the next, so the kids fall back room by room to the fort. In the end Mortimer gets invited in, and the gang delivers the presents.

## How a battle works
Burglars walk the path. If one arrives, it steals pillows; at zero pillows the fort falls. Gears come from flustered burglars, cleared waves and calling waves early.

Each burglar asks a different question:

| Burglar | Problem | Answer |
| --- | --- | --- |
| Tiptoer, Raccoon | Crowds | Marshmallows, Boom Box |
| Scooter | Speed | Goo, Bubbles |
| Cushion Guy | Padding shrinks every hit | Tickle Bot, Lullaby Mode |
| Raincoat | Immune to goo | Socks, Bubbles |
| Potted Plant | Hidden until close | Night-Light |
| Balloonist | Floats over goo and ducks | Socks, Marshmallows |
| Coach | Speeds up friends | Aim at him early |
| Just One Tall Man | Splits into 3 raccoons | Splash behind him |

## Rewards
90% of pillows kept is 3 stars, half is 2, any win is 1. A Midnight win adds a moon worth 1 star. That makes 20 stars in all, and the workbench costs 36 to fill, so players choose what to improve and can swap any time.

## Look
Thick indigo outlines, warm lamps against a cold night, cardboard, masking tape and blueprint paper. Everything is drawn by code in `js/art`. On upright phones the room itself turns sideways so the board fills the screen.

## How the code is split
* `js/data` words and numbers, safe to edit
* `js/game/engine.js` the rules, with no drawing in it
* `js/game/render.js` the drawing, which never changes the rules
* `js/art` the artwork, `js/ui` menus and buttons, `js/core` saving and sound
