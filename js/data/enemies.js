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
    digger: { name: 'Tunnel Tim', nerve: 125, speed: 0.8, gears: 13, steals: 1, burrow: 5, note: 'Digs under your inventions, then pops back up. Lost, usually.' },
    wrap: { name: 'Bubble Wrap Bob', nerve: 130, speed: 0.7, gears: 14, steals: 2, wrap: 9, note: 'Every hit just pops a bubble until the wrap runs out. Use fast inventions.' },
    windup: { name: 'Wind-Up Walter', nerve: 120, speed: 0.6, gears: 11, steals: 1, rev: 1.7, note: 'The more you bother him, the faster he goes. Finish him off quickly.' },
    medic: { name: 'Cocoa Carla', nerve: 170, speed: 0.75, gears: 16, steals: 1, heal: 2.6, note: 'Hands out cocoa that calms nearby burglars back down. Get her first.' },
    bossGus: { name: 'Big Gus', boss: 1, nerve: 640, speed: 0.42, gears: 80, steals: 6, pad: 3, note: 'The muscle. Mostly here for the leftovers.' },
    bossWheels: { name: 'Wheels McSkid', boss: 1, nerve: 1450, speed: 0.6, gears: 120, steals: 8, dash: 6, note: 'The getaway driver. Floors it every few seconds.' },
    bossChef: { name: 'Chef Swipe', boss: 1, nerve: 2500, speed: 0.45, gears: 150, steals: 8, throwT: 5.5, throwK: 'dough', note: 'Lobs sticky dough that jams your inventions.' },
    bossMagic: { name: 'The Great Fumblini', boss: 1, nerve: 3300, speed: 0.48, gears: 180, steals: 10, warp: 7, hideAfter: 1.6, note: 'Poof! He vanishes and pops up farther along.' },
    bossMort: { name: 'Mortimer Fumblewick', boss: 2, nerve: 6400, speed: 0.36, gears: 300, steals: 20, throwT: 7, throwK: 'claw', phases: [0.66, 0.33], note: 'The mastermind, driving the Grab-O-Tron 3000.' },
    bossNap: { name: 'Snoozy Sal', boss: 1, nerve: 4000, speed: 0.4, gears: 200, steals: 10, throwT: 6, throwK: 'pillow', dash: 7, note: 'Burgles in his sleep. Swings a pillow, and sometimes sleep-sprints.' },
    bossAxel: { name: 'Triple Axel', boss: 1, nerve: 5600, speed: 0.55, gears: 250, steals: 10, dash: 4, phases: [0.66, 0.33], note: 'Figure skating villain. Gives himself a perfect ten.' },
    bossDodge: { name: 'Coach Crusher', boss: 1, nerve: 7000, speed: 0.4, gears: 260, steals: 12, throwT: 4, throwK: 'ball', cheer: 0.4, pad: 8, note: 'Throws dodgeballs at your inventions and yells at everyone to hustle.' },
    bossPlow: { name: 'The Plowman', boss: 1, nerve: 7600, speed: 0.42, gears: 300, steals: 14, pad: 16, dash: 8, note: 'Drives a snowplow with a very thick blade. Bring feathers and airplanes.' },
    bossDuctor: { name: 'Connie Ductor', boss: 1, nerve: 8400, speed: 0.44, gears: 320, steals: 14, throwT: 5, throwK: 'ticket', dash: 6, note: 'All aboard! Punches tickets, and your inventions do not have one.' },
    bossShush: { name: 'The Shusher', boss: 1, nerve: 9200, speed: 0.4, gears: 340, steals: 14, throwT: 3.6, throwK: 'book', hide: true, note: 'A librarian so quiet that only Night-Lights notice her. Throws heavy books.' },
    bossFudge: { name: 'Duke Fudgington', boss: 1, nerve: 9600, speed: 0.36, gears: 350, steals: 16, pad: 14, throwT: 5, throwK: 'gum', split: ['wrap', 5], note: 'Owns the candy factory and most of the candy. Full of surprises.' },
    bossStilts: { name: 'Long Larry', boss: 1, nerve: 10000, speed: 0.6, gears: 360, steals: 16, fly: true, throwT: 5, throwK: 'pie', phases: [0.6, 0.3], note: 'Steps right over goo and ducks. Throws pies from way up there.' },
    bossTock: { name: 'Tilda Tock', boss: 1, nerve: 10800, speed: 0.36, gears: 380, steals: 16, rev: 1.6, warp: 9, hideAfter: 1.2, throwT: 6, throwK: 'cog', note: 'Skips a few seconds ahead whenever she likes, and only gets faster.' },
    bossPrist: { name: 'Percival Pristine', boss: 2, nerve: 13500, speed: 0.33, gears: 500, steals: 25, pad: 10, throwT: 4.5, throwK: 'tag', phases: [0.8, 0.6, 0.4, 0.2], note: 'Owns nine thousand toys. Has never played with one. Still in his original box.' },
    bossDrip: { name: 'Big Drip', boss: 1, nerve: 4600, speed: 0.44, gears: 220, steals: 10, throwT: 5.5, throwK: 'plunger', note: 'A plumber gone wrong. Flings plungers that jam inventions.' },
    bossSled: { name: 'Baron von Slush', boss: 1, nerve: 5400, speed: 0.5, gears: 240, steals: 10, dash: 5, phases: [0.5], note: 'Three-time sledding champion of his own driveway.' },
    bossMum: { name: 'Mother Fumblewick', boss: 2, nerve: 8800, speed: 0.34, gears: 400, steals: 20, throwT: 6, throwK: 'yarn', phases: [0.75, 0.5, 0.25], note: 'Mortimer\'s mother. Eighty-one years old and never once been told no.' }
  };
  OPF.ENEMY_ORDER = ['tip', 'scoot', 'gus', 'rain', 'plant', 'balloon', 'coach', 'coat', 'raccoon', 'digger', 'wrap', 'windup', 'medic', 'bossGus', 'bossWheels', 'bossChef', 'bossMagic', 'bossNap', 'bossMort', 'bossDrip', 'bossSled', 'bossAxel', 'bossDodge', 'bossPlow', 'bossMum', 'bossDuctor', 'bossShush', 'bossFudge', 'bossStilts', 'bossTock', 'bossPrist'];
  /* Things they shout as they run away */
  OPF.YELPS = ['I quit!', 'Not the socks!', 'My eyebrows!', 'I want my mom!', 'Too fluffy!', 'Nope nope nope', 'I was never here!', 'So sticky!', 'Tell no one!', 'Retreat!', 'I need a nap', 'Worst job ever', 'Hee hee... stop!', 'My good shoes!'];
})(window.OPF = window.OPF || {});
