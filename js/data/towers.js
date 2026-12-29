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
      code: 'S.P.L.A.T.', full: 'Squishy Projectile Launcher, All Toasted',
      name: 'Marshmallow Mortar', short: 'Mallow', unlock: 0,
      blurb: 'The biggest wooden spoon in the kitchen flings marshmallows that go SPLAT on a whole group.',
      good: 'Crowds', weak: 'Fast burglars',
      levels: [
        { cost: 110, dmg: 20, rate: 0.6, range: 3, splash: 0.9 },
        { cost: 95, dmg: 34, rate: 0.65, range: 3.15, splash: 0.95 },
        { cost: 160, dmg: 56, rate: 0.7, range: 3.3, splash: 1.05 }],
      A: { name: "S'more Storm", text: 'Launches three marshmallows at once.', cost: 310, dmg: 54, rate: 0.75, range: 3.4, splash: 1, multi: 3 },
      B: { name: 'Jumbo Mallow', text: 'One gigantic marshmallow. Sticky enough to slow a crowd.', cost: 320, dmg: 165, rate: 0.55, range: 3.4, splash: 1.45, slow: 0.4, slowT: 1.6 }
    },
    goo: {
      code: 'G.O.O.P.', full: 'Garden-hose Of Oozy Punishment',
      name: 'Goo Geyser', short: 'Goo', unlock: 0,
      blurb: 'A water jug, a hose and a plunger pump. Squirts slime puddles that burglars wade through slowly.',
      good: 'Slowing groups', weak: 'Raincoats, balloons',
      levels: [
        { cost: 80, dmg: 4, rate: 0.45, range: 2.3, slow: 0.35, pud: 0.75, dur: 3.4 },
        { cost: 70, dmg: 8, rate: 0.5, range: 2.45, slow: 0.45, pud: 0.8, dur: 3.8 },
        { cost: 120, dmg: 14, rate: 0.55, range: 2.6, slow: 0.52, pud: 0.88, dur: 4.2 }],
      A: { name: 'Super Glue Geyser', text: 'Fresh puddles glue feet to the floor for a moment.', cost: 240, dmg: 18, rate: 0.6, range: 2.7, slow: 0.6, pud: 0.95, dur: 4.4, root: 1 },
      B: { name: 'Fizzy Goo', text: 'Puddles fizz and pop for lots of extra fluster.', cost: 260, dmg: 62, rate: 0.6, range: 2.7, slow: 0.5, pud: 0.95, dur: 4.4 }
    },
    bubble: {
      code: 'B.U.B.B.L.E.', full: 'Burglar-Upending Bubbles, Big, Loud, Everywhere',
      name: 'Bubble-O-Matic', short: 'Bubble', unlock: 0,
      blurb: 'A desk fan and a hula hoop of soap. Traps a burglar in a big floating bubble until it pops.',
      good: 'Stopping one burglar', weak: 'Bosses pop out fast',
      levels: [
        { cost: 120, dmg: 18, rate: 0.36, range: 2.3, hold: 1.3 },
        { cost: 90, dmg: 34, rate: 0.42, range: 2.45, hold: 1.5 },
        { cost: 150, dmg: 60, rate: 0.48, range: 2.6, hold: 1.7 }],
      A: { name: 'Bubble Party', text: 'Traps three burglars at a time.', cost: 290, dmg: 64, rate: 0.5, range: 2.7, hold: 1.7, multi: 3 },
      B: { name: 'Soap Opera', text: 'Slippery bubbles: burglars take 50% more fluster while trapped.', cost: 260, dmg: 100, rate: 0.6, range: 2.7, hold: 2.1, vuln: 1.5 }
    },
    tickle: {
      code: 'T.I.C.K.L.E.', full: 'Tin Incorrigible Critter, Kinda Likes Elbows',
      name: 'Tickle Bot', short: 'Tickle', unlock: 1,
      blurb: 'A trash can with flashlight eyes and a feather. The longer it tickles, the stronger it gets.',
      good: 'Padded burglars, bosses', weak: 'Short reach',
      levels: [
        { cost: 150, dmg: 26, range: 1.6, ramp: 2.2 },
        { cost: 120, dmg: 44, range: 1.7, ramp: 2.3 },
        { cost: 190, dmg: 74, range: 1.8, ramp: 2.4 }],
      A: { name: 'Octo-Tickler', text: 'Four arms, four feathers, four giggling burglars.', cost: 340, dmg: 78, range: 1.95, ramp: 2.2, multi: 4 },
      B: { name: 'Giggle Overload', text: 'Tickles one burglar into total meltdown. Superb on bosses.', cost: 360, dmg: 95, range: 1.9, ramp: 5 }
    },
    lamp: {
      code: 'G.L.O.W.', full: 'Gadget Lighting Our Way',
      name: 'Night-Light', short: 'Light', unlock: 1,
      blurb: 'Holiday lights and a colander. Reveals burglars in disguise and cheers on nearby gadgets.',
      good: 'Boosting neighbors', weak: 'Does nothing alone',
      levels: [
        { cost: 100, range: 1.9, buffD: 0.15, buffR: 0.05 },
        { cost: 90, range: 2.05, buffD: 0.22, buffR: 0.1 },
        { cost: 150, range: 2.2, buffD: 0.3, buffR: 0.15 }],
      A: { name: 'Disco Ball', text: 'Everybody dance! Big speed boost, and dazzled burglars slow down.', cost: 280, range: 2.4, buffD: 0.3, buffR: 0.4, slow: 0.18 },
      B: { name: 'Treasure Lamp', text: 'Bigger boost, and burglars drop 50% more gears in its glow.', cost: 260, range: 2.4, buffD: 0.45, buffR: 0.15, gold: 0.5 }
    },
    boom: {
      code: 'B.O.O.M.', full: 'Big Old Obnoxious Music',
      name: 'Boom Box', short: 'Boom', unlock: 2,
      blurb: 'A stereo in a red wagon with cones for ears. Every beat flusters all burglars nearby at once.',
      good: 'Busy corners', weak: 'Padded burglars',
      levels: [
        { cost: 180, dmg: 22, rate: 0.85, range: 1.8 },
        { cost: 140, dmg: 38, rate: 0.9, range: 1.9 },
        { cost: 220, dmg: 62, rate: 0.95, range: 2 }],
      A: { name: 'Bass Drop', text: 'Every fourth beat blasts burglars backward.', cost: 360, dmg: 82, rate: 1, range: 2.2, knock: 0.9 },
      B: { name: 'Lullaby Mode', text: 'Sleepy tunes: burglars slow down and pads stop helping.', cost: 340, dmg: 78, rate: 1, range: 2.25, slow: 0.35, slowT: 1.3, pierce: true }
    },
    duck: {
      code: 'Q.U.A.C.K.', full: 'Quite Unstoppable Automatic Clockwork Kwackers',
      name: 'Wind-Up Ducks', short: 'Ducks', unlock: 3,
      blurb: 'A bathtub with a launch ramp. Waddling ducks march up the path and bonk whoever they meet.',
      good: 'Long straight paths', weak: 'Balloons fly over',
      levels: [
        { cost: 160, dmg: 34, rate: 0.34, range: 2, bumps: 4, reach: 6 },
        { cost: 130, dmg: 58, rate: 0.36, range: 2.1, bumps: 5, reach: 7 },
        { cost: 210, dmg: 92, rate: 0.38, range: 2.2, bumps: 6, reach: 8 }],
      A: { name: 'Duckzilla', text: 'One enormous duck that shoves burglars backward.', cost: 380, dmg: 210, rate: 0.26, range: 2.3, bumps: 12, reach: 9, big: true, knock: 0.6 },
      B: { name: 'Duck Parade', text: 'Three ducks in a row. Quack, quack, quack.', cost: 350, dmg: 88, rate: 0.36, range: 2.3, bumps: 6, reach: 9, multi: 3 }
    }
  };
  Object.assign(OPF.TOWERS, {
    corn: {
      code: 'P.O.P.', full: 'Pretty Obnoxious Popcorn',
      name: 'Popcorn Popper', short: 'Popcorn', unlock: 0,
      blurb: 'A kettle on a hot plate with a colander for a lid. Pops kernels in every direction. Brilliant up close.',
      good: 'Tight corners', weak: 'Padded burglars, short reach',
      levels: [
        { cost: 130, dmg: 8, rate: 0.85, range: 1.7, burst: 6 },
        { cost: 100, dmg: 12, rate: 0.95, range: 1.8, burst: 7 },
        { cost: 170, dmg: 18, rate: 1.05, range: 1.9, burst: 8 }],
      A: { name: 'Caramel Corn', text: 'Sticky kernels slow everyone they hit.', cost: 300, dmg: 22, rate: 1.1, range: 2, burst: 9, slow: 0.35, slowT: 1.4 },
      B: { name: 'Kettle Storm', text: 'A roaring blizzard of popcorn.', cost: 330, dmg: 21, rate: 1.2, range: 2.05, burst: 18 }
    },
    snow: {
      code: 'B.R.R.R.', full: 'Blizzard, Really Really Real',
      name: 'Snow Machine', short: 'Snow', unlock: 2,
      blurb: 'A shop vacuum running backwards into a picnic cooler. Hit them enough and they freeze solid.',
      good: 'Fast burglars, crowds', weak: 'Low fluster',
      levels: [
        { cost: 130, dmg: 13, rate: 0.9, range: 2.4, splash: 0.65, slow: 0.22, slowT: 1.6, chill: 5, ice: 1.1 },
        { cost: 110, dmg: 22, rate: 1, range: 2.55, splash: 0.7, slow: 0.27, slowT: 1.7, chill: 5, ice: 1.3 },
        { cost: 180, dmg: 36, rate: 1.1, range: 2.7, splash: 0.75, slow: 0.32, slowT: 1.8, chill: 4, ice: 1.5 }],
      A: { name: 'Shaken Snow Globe', text: 'Huge flurries that chill half the room.', cost: 320, dmg: 40, rate: 1.1, range: 2.9, splash: 1.35, slow: 0.36, slowT: 2, chill: 4, ice: 1.5 },
      B: { name: 'Deep Freeze', text: 'Freezes in two hits. Frozen burglars take 60% more fluster.', cost: 340, dmg: 52, rate: 1.1, range: 2.8, splash: 0.8, slow: 0.36, slowT: 2, chill: 2, ice: 1.6, crack: 1.6 }
    },
    bank: {
      code: 'O.I.N.K.', full: 'Our Income, Nickels Kept',
      name: 'Piggy Bank', short: 'Piggy', unlock: 3, dials: ['power'],
      blurb: 'The Bureau treasurer. Pays out gears after every wave. Only your first 3 pay, so buy early.',
      good: 'Long rooms', weak: 'Does not fight',
      levels: [
        { cost: 150, range: 1.2, pay: 34 },
        { cost: 110, range: 1.2, pay: 58 },
        { cost: 170, range: 1.2, pay: 92 }],
      A: { name: 'Golden Piggy', text: 'Solid gold. Pays far more every wave.', cost: 280, range: 1.2, pay: 160 },
      B: { name: 'Coin Fountain', text: 'Pays a little more, and burglars nearby drop 60% more gears.', cost: 260, range: 2.6, pay: 105, gold: 0.6 }
    },
    plane: {
      code: 'F.O.L.D.', full: 'Flying Origami, Launched Dramatically',
      name: 'Paper Airplane Launcher', short: 'Planes', unlock: 4,
      blurb: 'An ironing board and a giant rubber band. Fires airplanes clear across the room, pointy enough for pads.',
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
      code: 'Y.O.I.N.K.', full: 'Yanks Overconfident Intruders, No Kidding',
      name: 'Plunger Yoinker', short: 'Yoink', unlock: 1,
      blurb: 'Fires a plunger on a bungee cord and drags a burglar back the way they came.',
      good: 'Runaways near the fort', weak: 'Barely budges bosses',
      levels: [
        { cost: 120, dmg: 24, rate: 0.28, range: 2.6, pull: 1.8 },
        { cost: 100, dmg: 44, rate: 0.31, range: 2.8, pull: 2.2 },
        { cost: 160, dmg: 78, rate: 0.34, range: 3, pull: 2.6 }],
      A: { name: 'Double Dunker', text: 'Two plungers, two burglars, one very long walk back.', cost: 300, dmg: 96, rate: 0.36, range: 3.1, pull: 2.8, multi: 2 },
      B: { name: 'The Big Yoink', text: 'Hauls one burglar halfway home and leaves them dizzy.', cost: 330, dmg: 260, rate: 0.32, range: 3.3, pull: 5, stun: 1.2 }
    },
    gum: {
      code: 'C.H.E.W.', full: 'Crank-Handled Extra-loud Whirligig',
      name: 'Gumball Blaster', short: 'Gumball', unlock: 3,
      blurb: 'A hand-cranked gumball machine. The longer it cranks, the faster it fires.',
      good: 'Long, steady crowds', weak: 'Padded burglars, slow to start',
      levels: [
        { cost: 130, dmg: 11, rate: 5, range: 2.5 },
        { cost: 110, dmg: 18, rate: 5.5, range: 2.65 },
        { cost: 180, dmg: 28, rate: 6, range: 2.8 }],
      A: { name: 'Jawbreaker Cannon', text: 'Rock-hard candy that ignores padding completely.', cost: 340, dmg: 64, rate: 5, range: 2.95, pierce: true },
      B: { name: 'Bouncy Gum', text: 'Every gumball bounces on to two more burglars.', cost: 330, dmg: 32, rate: 6.5, range: 2.9, bounce: 2 }
    },
    yoyo: {
      code: 'S.P.I.N.', full: 'String, Plastic, Incredible Nonsense',
      name: 'Yo-Yo Cannon', short: 'Yo-yo', unlock: 5,
      blurb: 'Hurls a giant yo-yo that clobbers everyone on the way out, then again on the way back.',
      good: 'Lines of burglars', weak: 'Lone burglars',
      levels: [
        { cost: 150, dmg: 26, rate: 0.55, range: 2.7 },
        { cost: 120, dmg: 45, rate: 0.58, range: 2.9 },
        { cost: 200, dmg: 74, rate: 0.62, range: 3.1 }],
      A: { name: 'Around the World', text: 'Swings in a giant circle and bonks everybody nearby.', cost: 360, dmg: 118, rate: 0.62, range: 2.3, orbit: true },
      B: { name: 'Walk the Dog', text: 'Spins on the spot at the far end, chewing through whoever is there.', cost: 370, dmg: 92, rate: 0.55, range: 3.2, walk: 1.3 }
    },
    can: {
      code: 'C.A.N.S.', full: 'Communication Apparatus, Needs String',
      name: 'Tin Can Phones', short: 'Cans', unlock: 6, dials: ['speed', 'reach'],
      blurb: 'String connects every gadget nearby. They talk to each other, so they fire faster and see farther.',
      good: 'Clusters of gadgets', weak: 'Does nothing alone',
      levels: [
        { cost: 120, range: 1.9, buffR: 0.12, buffG: 0.06 },
        { cost: 100, range: 2.05, buffR: 0.18, buffG: 0.09 },
        { cost: 160, range: 2.2, buffR: 0.25, buffG: 0.12 }],
      A: { name: 'Party Line', text: 'Calls in favors: your helpers recharge 50% faster.', cost: 270, range: 2.35, buffR: 0.28, buffG: 0.14, help: 0.5 },
      B: { name: 'Conference Call', text: 'Every gadget on the line makes all the others 5% stronger.', cost: 300, range: 2.5, buffR: 0.25, buffG: 0.14, each: 0.05 }
    },
    fizz: {
      code: 'F.I.Z.Z.', full: 'Fruit-flavored Intense Zooming Zap',
      name: 'Soda Fizzler', short: 'Soda', unlock: 7,
      blurb: 'Shake, shake, PSSSHHH! A jet of soda soaks everyone in a straight line.',
      good: 'Straight hallways', weak: 'Slow to shake up',
      levels: [
        { cost: 170, dmg: 34, rate: 0.5, range: 3.2, wide: 0.42, knock: 0.2 },
        { cost: 140, dmg: 56, rate: 0.53, range: 3.4, wide: 0.44, knock: 0.22 },
        { cost: 220, dmg: 90, rate: 0.56, range: 3.6, wide: 0.46, knock: 0.25 }],
      A: { name: 'Soda-nami', text: 'One enormous wave that shoves the whole line backward.', cost: 380, dmg: 125, rate: 0.55, range: 3.8, wide: 0.85, knock: 0.7 },
      B: { name: 'Six-Pack', text: 'Three jets at three different burglars.', cost: 390, dmg: 98, rate: 0.62, range: 3.8, wide: 0.46, knock: 0.25, multi: 3 }
    },
    beam: {
      code: 'B.E.A.M.', full: 'Batteries Entirely At Max',
      name: 'Flashlight Zapper', short: 'Zapper', unlock: 8,
      blurb: 'Nine batteries and a mirror. The beam gets hotter the longer it stays on one burglar, and it spots disguises.',
      good: 'Tough burglars, disguises', weak: 'Padded burglars, big crowds',
      levels: [
        { cost: 170, dmg: 24, range: 3.2, ramp: 2.6 },
        { cost: 140, dmg: 41, range: 3.4, ramp: 2.8 },
        { cost: 220, dmg: 68, range: 3.6, ramp: 3 }],
      A: { name: 'Prism Split', text: 'One beam goes in, three beams come out.', cost: 380, dmg: 70, range: 3.8, ramp: 2.6, multi: 3 },
      B: { name: 'Magnifying Glass', text: 'One blinding beam that burns right through padding.', cost: 400, dmg: 92, range: 4.1, ramp: 4.6, pierce: true }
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
    piggy: { name: 'Piggy Bank', text: 'Start with 25 more gears', icon: 'gear' },
    stuffing: { name: 'Better Batteries', text: 'Gadgets deal 5% more fluster', icon: 'bolt' },
    scope: { name: 'Paper Telescope', text: 'Gadgets reach 4% farther', icon: 'scope' },
    treats: { name: 'Dog Treats', text: 'Helpers recharge 10% faster', icon: 'bone' },
    bargain: { name: 'Spare Parts Bin', text: 'Upgrades cost 5% less', icon: 'tool' }
  };
  OPF.PERK_COST = [1, 2, 3];
})(window.OPF = window.OPF || {});
