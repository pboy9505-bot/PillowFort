/* GADGETS (the towers).
   Every number a designer might want to tweak lives here.
   cost   = gears to buy or upgrade      dmg   = "fluster" dealt per hit
   rate   = shots per second             range = reach, measured in floor tiles
   Each gadget has 3 levels, then a choice of two final forms (A or B). */
(function (OPF) {
  OPF.TOWERS = {
    sock: {
      code: 'S.O.C.K.', full: 'Slings Old Cotton Kickwear',
      name: 'Sock Slinger', short: 'Socks', unlock: 0,
      blurb: 'A mailing tube taped to a leaf blower. Cheap, quick, and slightly smelly.',
      good: 'Single burglars', weak: 'Padded burglars',
      levels: [
        { cost: 60, dmg: 11, rate: 1.4, range: 2.3 },
        { cost: 55, dmg: 17, rate: 1.6, range: 2.45 },
        { cost: 100, dmg: 25, rate: 1.8, range: 2.6 }],
      A: { name: 'Gym Sock Gatling', text: 'Fires a blizzard of socks.', cost: 230, dmg: 24, rate: 5, range: 2.7 },
      B: { name: 'The Stinker', text: 'One awful sock. The smell lingers and burglars take 25% more fluster.', cost: 210, dmg: 48, rate: 1.8, range: 2.8, stink: 24, stinkT: 3, vuln: 1.25 }
    },
    mallow: {
      code: 'T.O.A.S.T.', full: 'Tosses Old And Squishy Treats',
      name: 'Marshmallow Toaster', short: 'Toaster', unlock: 0,
      blurb: 'A giant toaster. Push the lever, wait for the ding, and marshmallows go SPLAT on a whole group.',
      good: 'Crowds', weak: 'Fast burglars',
      levels: [
        { cost: 110, dmg: 20, rate: 0.6, range: 3, splash: 0.9 },
        { cost: 95, dmg: 34, rate: 0.65, range: 3.15, splash: 0.95 },
        { cost: 160, dmg: 56, rate: 0.7, range: 3.3, splash: 1.05 }],
      A: { name: 'Four-Slice S\'mores', text: 'Four slots, three marshmallows at once. The fourth is for you.', cost: 310, dmg: 54, rate: 0.75, range: 3.4, splash: 1, multi: 3 },
      B: { name: 'Jumbo Mallow', text: 'One marshmallow that does not fit in a toaster. Sticky enough to slow a crowd.', cost: 320, dmg: 165, rate: 0.55, range: 3.4, splash: 1.45, slow: 0.4, slowT: 1.6 }
    },
    goo: {
      code: 'S.L.I.M.E.', full: 'Squirts Lots In Messy Explosions',
      name: 'Slime Soaker', short: 'Slime', unlock: 0,
      blurb: 'The biggest water blaster on the block, and that is not water. Leaves puddles that burglars wade through slowly.',
      good: 'Slowing groups', weak: 'Raincoats, balloons',
      levels: [
        { cost: 80, dmg: 4, rate: 0.45, range: 2.3, slow: 0.35, pud: 0.75, dur: 3.4 },
        { cost: 70, dmg: 8, rate: 0.5, range: 2.45, slow: 0.45, pud: 0.8, dur: 3.8 },
        { cost: 120, dmg: 14, rate: 0.55, range: 2.6, slow: 0.52, pud: 0.88, dur: 4.2 }],
      A: { name: 'Glue Tank', text: 'Filled with school glue. Fresh puddles stick feet to the floor for a moment.', cost: 240, dmg: 18, rate: 0.6, range: 2.7, slow: 0.6, pud: 0.95, dur: 4.4, root: 1 },
      B: { name: 'Fizzy Slime', text: 'Puddles fizz and pop for lots of extra fluster.', cost: 260, dmg: 62, rate: 0.6, range: 2.7, slow: 0.5, pud: 0.95, dur: 4.4 }
    },
    bubble: {
      code: 'T.U.B.A.', full: 'Traps Unlucky Burglars Airborne',
      name: 'Bubble Tuba', short: 'Tuba', unlock: 0,
      blurb: 'A tuba made of garden hose. One big OOMPAH traps a burglar in a floating bubble until it pops.',
      good: 'Stopping one burglar', weak: 'Bosses pop out fast',
      levels: [
        { cost: 120, dmg: 18, rate: 0.36, range: 2.3, hold: 1.3 },
        { cost: 90, dmg: 34, rate: 0.42, range: 2.45, hold: 1.5 },
        { cost: 150, dmg: 60, rate: 0.48, range: 2.6, hold: 1.7 }],
      A: { name: 'Brass Section', text: 'Three horns trap three burglars at a time.', cost: 290, dmg: 64, rate: 0.5, range: 2.7, hold: 1.7, multi: 3 },
      B: { name: 'Soap Opera', text: 'One enormous horn. Burglars take 50% more fluster while trapped.', cost: 260, dmg: 100, rate: 0.6, range: 2.7, hold: 2.1, vuln: 1.5 }
    },
    tickle: {
      code: 'J.A.C.K.', full: 'Just A Cuddly Kook',
      name: 'Tickle-in-the-Box', short: 'Tickler', unlock: 1,
      blurb: 'Something furry lives in this box. It springs out and tickles, and the longer it tickles, the stronger it gets.',
      good: 'Padded burglars, bosses', weak: 'Short reach',
      levels: [
        { cost: 150, dmg: 26, range: 1.6, ramp: 2.2 },
        { cost: 120, dmg: 44, range: 1.7, ramp: 2.3 },
        { cost: 190, dmg: 74, range: 1.8, ramp: 2.4 }],
      A: { name: 'Full House', text: 'Four of them live in there now. Four giggling burglars.', cost: 340, dmg: 78, range: 1.95, ramp: 2.2, multi: 4 },
      B: { name: 'The Big Kook', text: 'Tickles one burglar into total meltdown. Superb on bosses.', cost: 360, dmg: 95, range: 1.9, ramp: 5 }
    },
    lamp: {
      code: 'G.L.O.W.', full: 'Genuinely Luminous Outdoor Wigglers',
      name: 'Firefly Jar', short: 'Fireflies', unlock: 1,
      blurb: 'Caught fair and square, let go every morning. Reveals burglars in disguise and cheers on nearby gadgets.',
      good: 'Boosting neighbors', weak: 'Does nothing alone',
      levels: [
        { cost: 100, range: 1.9, buffD: 0.15, buffR: 0.05 },
        { cost: 90, range: 2.05, buffD: 0.22, buffR: 0.1 },
        { cost: 150, range: 2.2, buffD: 0.3, buffR: 0.15 }],
      A: { name: 'Disco Bugs', text: 'Everybody dance! Big speed boost, and dazzled burglars slow down.', cost: 280, range: 2.4, buffD: 0.3, buffR: 0.4, slow: 0.18 },
      B: { name: 'Treasure Jar', text: 'Bigger boost, and burglars drop 50% more gears in its glow.', cost: 260, range: 2.4, buffD: 0.45, buffR: 0.15, gold: 0.5 }
    },
    boom: {
      code: 'B.A.N.G.', full: 'Banana-powered Angry Noise Generator',
      name: 'Pot Lid Monkey', short: 'Monkey', unlock: 2,
      blurb: 'Somebody gave the sock monkey two pot lids. Every crash flusters all burglars nearby at once.',
      good: 'Busy corners', weak: 'Padded burglars',
      levels: [
        { cost: 180, dmg: 22, rate: 0.85, range: 1.8 },
        { cost: 140, dmg: 38, rate: 0.9, range: 1.9 },
        { cost: 220, dmg: 62, rate: 0.95, range: 2 }],
      A: { name: 'Heavy Metal', text: 'Every fourth crash blasts burglars backward.', cost: 360, dmg: 82, rate: 1, range: 2.2, knock: 0.9 },
      B: { name: 'Sleepy Monkey', text: 'Soft, sleepy crashes: burglars slow down and pads stop helping.', cost: 340, dmg: 78, rate: 1, range: 2.25, slow: 0.35, slowT: 1.3, pierce: true }
    },
    duck: {
      code: 'M.A.M.A.', full: 'Mother Always Marches Alongside',
      name: 'Mama Duck', short: 'Mama Duck', unlock: 3,
      blurb: 'She has goggles, she has a hatch, and she has children. They waddle up the path and bonk whoever they meet.',
      good: 'Long straight paths', weak: 'Balloons fly over',
      levels: [
        { cost: 160, dmg: 34, rate: 0.34, range: 2, bumps: 4, reach: 6 },
        { cost: 130, dmg: 58, rate: 0.36, range: 2.1, bumps: 5, reach: 7 },
        { cost: 210, dmg: 92, rate: 0.38, range: 2.2, bumps: 6, reach: 8 }],
      A: { name: 'Duckzilla', text: 'One enormous duckling that shoves burglars backward.', cost: 380, dmg: 210, rate: 0.26, range: 2.3, bumps: 12, reach: 9, big: true, knock: 0.6 },
      B: { name: 'Duck Parade', text: 'Three ducklings in a row. Quack, quack, quack.', cost: 350, dmg: 88, rate: 0.36, range: 2.3, bumps: 6, reach: 9, multi: 3 }
    }
  };
  Object.assign(OPF.TOWERS, {
    corn: {
      code: 'L.A.V.A.', full: 'Launches Awfully Volcanic Appetizers',
      name: 'Popcorn Volcano', short: 'Volcano', unlock: 0,
      blurb: 'First prize at the science fair, then banned from the science fair. Erupts popcorn in every direction. Brilliant up close.',
      good: 'Tight corners', weak: 'Padded burglars, short reach',
      levels: [
        { cost: 130, dmg: 8, rate: 0.85, range: 1.7, burst: 6 },
        { cost: 100, dmg: 12, rate: 0.95, range: 1.8, burst: 7 },
        { cost: 170, dmg: 18, rate: 1.05, range: 1.9, burst: 8 }],
      A: { name: 'Caramel Lava', text: 'Sticky kernels slow everyone they hit.', cost: 300, dmg: 22, rate: 1.1, range: 2, burst: 9, slow: 0.35, slowT: 1.4 },
      B: { name: 'Mount Butterworth', text: 'A roaring eruption of popcorn.', cost: 330, dmg: 21, rate: 1.2, range: 2.05, burst: 18 }
    },
    snow: {
      code: 'F.R.I.D.G.E.', full: 'Frosty Revenge In Door-Guarded Enclosure',
      name: 'Blizzard Fridge', short: 'Fridge', unlock: 2,
      blurb: 'The old garage fridge. The door flies open and it throws snow. Hit burglars enough and they freeze solid.',
      good: 'Fast burglars, crowds', weak: 'Low fluster',
      levels: [
        { cost: 130, dmg: 13, rate: 0.9, range: 2.4, splash: 0.65, slow: 0.22, slowT: 1.6, chill: 5, ice: 1.1 },
        { cost: 110, dmg: 22, rate: 1, range: 2.55, splash: 0.7, slow: 0.27, slowT: 1.7, chill: 5, ice: 1.3 },
        { cost: 180, dmg: 36, rate: 1.1, range: 2.7, splash: 0.75, slow: 0.32, slowT: 1.8, chill: 4, ice: 1.5 }],
      A: { name: 'Double Door', text: 'Huge flurries that chill half the room.', cost: 320, dmg: 40, rate: 1.1, range: 2.9, splash: 1.35, slow: 0.36, slowT: 2, chill: 4, ice: 1.5 },
      B: { name: 'Deep Freeze', text: 'Freezes in two hits. Frozen burglars take 60% more fluster.', cost: 340, dmg: 52, rate: 1.1, range: 2.8, splash: 0.8, slow: 0.36, slowT: 2, chill: 2, ice: 1.6, crack: 1.6 }
    },
    bank: {
      code: 'S.O.U.R.', full: 'Secretly Our Ultimate Revenue',
      name: 'Lemonade Stand', short: 'Lemonade', unlock: 3, dials: ['power'],
      blurb: 'The Bureau\'s only legal income. Pays out gears after every wave. Only your first 3 pay, so buy early.',
      good: 'Long rooms', weak: 'Does not fight',
      levels: [
        { cost: 150, range: 1.2, pay: 34 },
        { cost: 110, range: 1.2, pay: 58 },
        { cost: 170, range: 1.2, pay: 92 }],
      A: { name: 'Lemonade Empire', text: 'Solid gold. Pays far more every wave.', cost: 280, range: 1.2, pay: 160 },
      B: { name: 'Free Refills', text: 'Pays a little more, and burglars nearby stop for a drink and drop 60% more gears.', cost: 260, range: 2.6, pay: 105, gold: 0.6 }
    },
    plane: {
      code: 'C.H.O.M.P.', full: 'Clamps Homework, Outputs Mean Planes',
      name: 'Stapler Airways', short: 'Stapler', unlock: 4,
      blurb: 'A stapler the size of an alligator. CHOMP! Homework goes in, airplanes come out, clear across the room.',
      good: 'Bosses, long range', weak: 'Slow, one at a time',
      levels: [
        { cost: 170, dmg: 72, rate: 0.36, range: 5.2 },
        { cost: 150, dmg: 125, rate: 0.4, range: 5.6 },
        { cost: 240, dmg: 215, rate: 0.44, range: 6 }],
      A: { name: 'Paper Squadron', text: 'Launches three airplanes at three burglars.', cost: 380, dmg: 215, rate: 0.46, range: 6.4, multi: 3 },
      B: { name: 'Origami Dragon', text: 'One magnificent dragon that bowls through a whole crowd.', cost: 420, dmg: 560, rate: 0.4, range: 6.6, blast: 0.95 }
    }
  });
  /* The six newest gadgets */
  Object.assign(OPF.TOWERS, {
    yank: {
      code: 'R.E.E.L.', full: 'Rescues Everyone\'s Expensive Loot',
      name: 'Plunger Fishing Rod', short: 'Fishing', unlock: 1,
      blurb: 'Casts a plunger, hooks a burglar, and reels them back the way they came.',
      good: 'Runaways near the fort', weak: 'Barely budges bosses',
      levels: [
        { cost: 120, dmg: 24, rate: 0.28, range: 2.6, pull: 1.8 },
        { cost: 100, dmg: 44, rate: 0.31, range: 2.8, pull: 2.2 },
        { cost: 160, dmg: 78, rate: 0.34, range: 3, pull: 2.6 }],
      A: { name: 'Double Cast', text: 'Two rods, two burglars, one very long walk back.', cost: 300, dmg: 96, rate: 0.36, range: 3.1, pull: 2.8, multi: 2 },
      B: { name: 'The Big One', text: 'Hauls one burglar halfway home and leaves them dizzy.', cost: 330, dmg: 260, rate: 0.32, range: 3.3, pull: 5, stun: 1.2 }
    },
    gum: {
      code: 'M.I.X.E.R.', full: 'Makes Intruders X-tremely Embarrassed, Really',
      name: 'Gumball Mixer', short: 'Mixer', unlock: 3,
      blurb: 'A kitchen mixer with a fishbowl of gumballs on top. The longer it spins, the faster it fires.',
      good: 'Long, steady crowds', weak: 'Padded burglars, slow to start',
      levels: [
        { cost: 130, dmg: 11, rate: 5, range: 2.5 },
        { cost: 110, dmg: 18, rate: 5.5, range: 2.65 },
        { cost: 180, dmg: 28, rate: 6, range: 2.8 }],
      A: { name: 'Jawbreaker Whisk', text: 'Rock-hard candy that ignores padding completely.', cost: 340, dmg: 64, rate: 5, range: 2.95, pierce: true },
      B: { name: 'Four Beaters', text: 'Every gumball bounces on to two more burglars.', cost: 330, dmg: 32, rate: 6.5, range: 2.9, bounce: 2 }
    },
    yoyo: {
      code: 'W.H.E.E.L.', full: 'Whizzes Hard, Ends Everyone\'s Larceny',
      name: 'Yo-Yo Cycle', short: 'Yo-yo', unlock: 5,
      blurb: 'Half a bicycle and one giant yo-yo. It clobbers everyone on the way out, then again on the way back.',
      good: 'Lines of burglars', weak: 'Lone burglars',
      levels: [
        { cost: 150, dmg: 26, rate: 0.55, range: 2.7 },
        { cost: 120, dmg: 45, rate: 0.58, range: 2.9 },
        { cost: 200, dmg: 74, rate: 0.62, range: 3.1 }],
      A: { name: 'Around the World', text: 'Swings in a giant circle and bonks everybody nearby.', cost: 360, dmg: 118, rate: 0.62, range: 2.3, orbit: true },
      B: { name: 'Walk the Dog', text: 'Spins on the spot at the far end, chewing through whoever is there.', cost: 370, dmg: 92, rate: 0.55, range: 3.2, walk: 1.3 }
    },
    can: {
      code: 'R.I.N.G.', full: 'Relays Incredibly Nosy Gossip',
      name: 'The Hotline', short: 'Hotline', unlock: 6, dials: ['speed', 'reach'],
      blurb: 'A big old telephone wired to every gadget nearby. They talk to each other, so they fire faster and see farther.',
      good: 'Clusters of gadgets', weak: 'Does nothing alone',
      levels: [
        { cost: 120, range: 1.9, buffR: 0.12, buffG: 0.06 },
        { cost: 100, range: 2.05, buffR: 0.18, buffG: 0.09 },
        { cost: 160, range: 2.2, buffR: 0.25, buffG: 0.12 }],
      A: { name: 'Party Line', text: 'Calls in favors: your helpers recharge 50% faster.', cost: 270, range: 2.35, buffR: 0.28, buffG: 0.14, help: 0.5 },
      B: { name: 'Conference Call', text: 'Every gadget on the line makes all the others 5% stronger.', cost: 300, range: 2.5, buffR: 0.25, buffG: 0.14, each: 0.05 }
    },
    fizz: {
      code: 'S.L.U.R.P.', full: 'Sticky Liquid Under Ridiculous Pressure',
      name: 'Soda Straw Cannon', short: 'Soda', unlock: 7,
      blurb: 'Extra large, no ice, shaken very hard. The straw soaks everyone in a straight line.',
      good: 'Straight hallways', weak: 'Slow to shake up',
      levels: [
        { cost: 170, dmg: 34, rate: 0.5, range: 3.2, wide: 0.42, knock: 0.2 },
        { cost: 140, dmg: 56, rate: 0.53, range: 3.4, wide: 0.44, knock: 0.22 },
        { cost: 220, dmg: 90, rate: 0.56, range: 3.6, wide: 0.46, knock: 0.25 }],
      A: { name: 'Mega Gulp', text: 'One enormous wave that shoves the whole line backward.', cost: 380, dmg: 125, rate: 0.55, range: 3.8, wide: 0.85, knock: 0.7 },
      B: { name: 'Three Straws', text: 'Three jets at three different burglars.', cost: 390, dmg: 98, rate: 0.62, range: 3.8, wide: 0.46, knock: 0.25, multi: 3 }
    },
    beam: {
      code: 'S.T.A.T.I.C.', full: 'Sits There And Toasts Intruders Constantly',
      name: 'Saturday Morning Zapper', short: 'TV', unlock: 8,
      blurb: 'A television aimed at burglars. The picture gets hotter the longer they watch, and it spots disguises.',
      good: 'Tough burglars, disguises', weak: 'Padded burglars, big crowds',
      levels: [
        { cost: 170, dmg: 24, range: 3.2, ramp: 2.6 },
        { cost: 140, dmg: 41, range: 3.4, ramp: 2.8 },
        { cost: 220, dmg: 68, range: 3.6, ramp: 3 }],
      A: { name: 'Color TV', text: 'Red, green and blue. Three beams, three burglars.', cost: 380, dmg: 70, range: 3.8, ramp: 2.6, multi: 3 },
      B: { name: 'Big Screen', text: 'One blinding beam that burns right through padding.', cost: 400, dmg: 92, range: 4.1, ramp: 4.6, pierce: true }
    }
  });
  OPF.TOWER_ORDER = ['sock', 'mallow', 'goo', 'bubble', 'corn', 'tickle', 'lamp', 'yank', 'boom', 'snow', 'gum', 'duck', 'bank', 'plane', 'yoyo', 'can', 'fizz', 'beam'];
  OPF.SELL = 0.75;

  /* Tune-ups: every gadget has three dials you can raise separately, at any
     level, on top of its normal upgrades. step = bonus per notch (5 notches).
     price = share of the gadget's own price for each notch. */
  OPF.TUNES = {
    power: { name: 'Power', step: 0.2, text: 'more fluster', price: [0.55, 0.95, 1.5, 2.2, 3] },
    speed: { name: 'Speed', step: 0.15, text: 'faster', price: [0.55, 0.95, 1.5, 2.2, 3] },
    reach: { name: 'Reach', step: 0.07, text: 'farther', price: [0.35, 0.6, 0.95, 1.4, 1.9] }
  };

  /* Helpers you trigger yourself */
  OPF.ABILITIES = {
    pillow: { name: 'Pillow Drop', unlock: 0, cd: 28, r: 1.25, target: true, text: 'Tap the floor to drop a mountain of pillows.' },
    dog: { name: 'Biscuit!', unlock: 0, cd: 48, text: 'Biscuit the dog chases burglars back down the path.' },
    cocoa: { name: 'Cocoa Break', unlock: 1, cd: 60, dur: 8, text: 'Every gadget works 60% faster for 8 seconds.' }
  };

  /* Workbench: permanent perks bought with stars */
  OPF.PERKS = {
    fluff: { name: 'Extra Fluff', text: 'Start with 2 more pillows', icon: 'pillow' },
    piggy: { name: 'Allowance', text: 'Start with 25 more gears', icon: 'gear' },
    stuffing: { name: 'Better Batteries', text: 'Gadgets deal 5% more fluster', icon: 'bolt' },
    scope: { name: 'Paper Telescope', text: 'Gadgets reach 4% farther', icon: 'scope' },
    treats: { name: 'Dog Treats', text: 'Helpers recharge 10% faster', icon: 'bone' },
    bargain: { name: 'Spare Parts Bin', text: 'Upgrades cost 5% less', icon: 'tool' }
  };
  OPF.PERK_COST = [1, 2, 3];
})(window.OPF = window.OPF || {});
