/* THE FUMBLEWICK GANG (the enemies).
   nerve = how much fluster they can take    speed  = floor tiles per second
   gears = reward                            steals = pillows lost if they reach the fort
   pad   = padding, subtracted from every hit */
(function (OPF) {
  OPF.ENEMIES = {
    tip: { name: 'Tiptoer', nerve: 42, speed: 0.85, gears: 6, steals: 1, note: 'Sneaky in theory. Squeaky in practice.' },
    scoot: { name: 'Scooter', nerve: 32, speed: 1.6, gears: 6, steals: 1, note: 'Very fast. Has not learned to brake.' },
    gus: { name: 'Cushion Guy', nerve: 165, speed: 0.55, gears: 14, steals: 2, pad: 6, note: 'Wears a sofa. Socks bounce off, so tickle him.' },
    rain: { name: 'Raincoat', nerve: 95, speed: 0.85, gears: 10, steals: 1, dry: true, note: 'Goo slides right off that coat.' },
    plant: { name: 'Potted Plant', nerve: 85, speed: 0.75, gears: 11, steals: 1, hide: true, note: 'Definitely a normal plant. Night-Lights spot him from afar.' },
    balloon: { name: 'Balloonist', nerve: 90, speed: 0.95, gears: 11, steals: 1, fly: true, note: 'Floats over goo and ducks. Afraid of heights.' },
    coach: { name: 'Coach', nerve: 130, speed: 0.75, gears: 16, steals: 1, cheer: 0.4, note: 'His whistle makes nearby burglars hustle.' },
    coat: { name: 'Just One Tall Man', nerve: 150, speed: 0.75, gears: 9, steals: 3, split: ['raccoon', 3], note: 'Three raccoons in a trench coat. Nobody has noticed.' },
    raccoon: { name: 'Raccoon', nerve: 42, speed: 1.35, gears: 4, steals: 1, note: 'Works for snacks.' },
    bossGus: { name: 'Big Gus', boss: 1, nerve: 640, speed: 0.42, gears: 80, steals: 6, pad: 3, note: 'The muscle. Mostly here for the leftovers.' },
    bossWheels: { name: 'Wheels McSkid', boss: 1, nerve: 1450, speed: 0.6, gears: 120, steals: 8, dash: 6, note: 'The getaway driver. Floors it every few seconds.' },
    bossChef: { name: 'Chef Swipe', boss: 1, nerve: 2500, speed: 0.45, gears: 150, steals: 8, throwT: 5.5, throwK: 'dough', note: 'Lobs sticky dough that jams your inventions.' },
    bossMagic: { name: 'The Great Fumblini', boss: 1, nerve: 3300, speed: 0.48, gears: 180, steals: 10, warp: 7, hideAfter: 1.6, note: 'Poof! He vanishes and pops up farther along.' },
    bossMort: { name: 'Mortimer Fumblewick', boss: 2, nerve: 6400, speed: 0.36, gears: 300, steals: 20, throwT: 7, throwK: 'claw', phases: [0.66, 0.33], note: 'The mastermind, driving the Grab-O-Tron 3000.' }
  };
  OPF.ENEMY_ORDER = ['tip', 'scoot', 'gus', 'rain', 'plant', 'balloon', 'coach', 'coat', 'raccoon', 'bossGus', 'bossWheels', 'bossChef', 'bossMagic', 'bossMort'];
  /* Things they shout as they run away */
  OPF.YELPS = ['I quit!', 'Not the socks!', 'My eyebrows!', 'I want my mom!', 'Too fluffy!', 'Nope nope nope', 'I was never here!', 'So sticky!', 'Tell no one!', 'Retreat!', 'I need a nap', 'Worst job ever', 'Hee hee... stop!', 'My good shoes!'];
})(window.OPF = window.OPF || {});
