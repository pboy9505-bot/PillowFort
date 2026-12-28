/* ACHIEVEMENTS. Add, reword or remove trophies here.
   pic   = a picture from assets/pics          tier = bronze, silver or gold
   stat + goal = counts up over the whole game (shows a progress bar)
   check = a test run at certain moments: "win" (room won), "build" (something
           built or upgraded), "any" (looks at the saved game)
   secret = shows as ??? until earned */
(function (OPF) {
  const classic = r => r.diff !== 'cozy';
  OPF.ACHIEVEMENTS = [
    { id: 'first', name: 'Not the Socks!', text: 'Fluster your first burglar.', pic: 'c_tip', tier: 'bronze', stat: 'ko', goal: 1 },
    { id: 'yard', name: 'Get Off My Lawn', text: 'Defend the Front Yard.', pic: 't_sock1', tier: 'bronze', on: 'any', check: s => !!s.levels[0] },
    { id: 'form', name: 'Final Form', text: 'Give an invention its final form.', pic: 'i_bolt', tier: 'bronze', stat: 'forms', goal: 1 },
    { id: 'dials', name: 'Turned Up to Eleven', text: 'Max out Power, Speed and Reach on one invention.', pic: 'i_tool', tier: 'bronze', on: 'build', check: r => r.towers.some(t => ['power', 'speed', 'reach'].every(k => t.tune[k] === OPF.TUNES[k].price.length)) },
    { id: 'early', name: 'Brave or Foolish', text: 'Call 15 waves early.', pic: 'c_scoot', tier: 'bronze', stat: 'early', goal: 15 },
    { id: 'ko500', name: 'Crowd Control', text: 'Fluster 500 burglars.', pic: 't_mallow1', tier: 'bronze', stat: 'ko', goal: 500 },
    { id: 'flump', name: 'Pillow Avalanche', text: 'Hit 8 burglars with one Pillow Drop.', pic: 'i_drop', tier: 'silver', best: 'flump', goal: 8 },
    { id: 'dog', name: 'Who\'s a Good Boy?', text: 'Have Biscuit chase 100 burglars.', pic: 'f_dog', tier: 'silver', stat: 'dog', goal: 100 },
    { id: 'duck', name: 'Quack Attack', text: 'Bonk 200 burglars with ducks.', pic: 't_duck1', tier: 'silver', stat: 'duck', goal: 200 },
    { id: 'bubble', name: 'Bubble Trouble', text: 'Trap 150 burglars in bubbles.', pic: 't_bubble1', tier: 'silver', stat: 'bubble', goal: 150 },
    { id: 'coon', name: 'Raccoon Relocation', text: 'Send 100 raccoons home.', pic: 'c_raccoon', tier: 'silver', stat: 'coon', goal: 100 },
    { id: 'tickled', name: 'Tickled Pink', text: 'Finish off a boss with a Tickle Bot.', pic: 't_tickle1', tier: 'silver', stat: 'bossTickle', goal: 1 },
    { id: 'eight', name: 'One of Everything', text: 'Have all 12 inventions in one room at once.', pic: 't_goo1', tier: 'silver', on: 'build', check: r => new Set(r.towers.map(t => t.type)).size === OPF.TOWER_ORDER.length },
    { id: 'perfect', name: 'Not One Pillow', text: 'Win a room on Classic or Midnight without losing a pillow.', pic: 'i_pillow', tier: 'silver', on: 'win', check: r => classic(r) && r.pillows === r.max },
    { id: 'laundry', name: 'Clean Laundry', text: 'Win on Classic or Midnight without building a Sock Slinger.', pic: 't_goo3', tier: 'silver', on: 'win', check: r => classic(r) && !r.used.sock },
    { id: 'hands', name: 'No Help Needed', text: 'Win on Classic or Midnight without using a helper.', pic: 'i_cocoa', tier: 'silver', on: 'win', check: r => classic(r) && !r.helped },
    { id: 'small', name: 'Small Toolbox', text: 'Win on Classic or Midnight after building 3 inventions or fewer.', pic: 'i_scope', tier: 'gold', on: 'win', check: r => classic(r) && r.built <= 3 },
    { id: 'gang', name: 'Rogues\' Gallery', text: 'Meet all 31 members of the gang.', pic: 'c_coat', tier: 'silver', count: s => OPF.ENEMY_ORDER.filter(k => s.seen[k]).length, goal: 31 },
    { id: 'story', name: 'Operation Complete', text: 'Save the Toy Drive.', pic: 'f_mort', tier: 'gold', on: 'any', check: s => !!s.levels[OPF.CHAPTERS[0].to] },
    { id: 'story2', name: 'Mother Knows Best', text: 'Win the Toy Shop and finish chapter 2.', pic: 'f_bossMum', tier: 'gold', on: 'any', check: s => !!s.levels[OPF.CHAPTERS[1].to] },
    { id: 'story3', name: 'Always Played With', text: 'Win the Museum and finish chapter 3.', pic: 'f_bossPrist', tier: 'gold', on: 'any', check: s => !!s.levels[OPF.CHAPTERS[2].to] },
    { id: 'cocoa', name: 'Cocoa Break', text: 'Stop 60 Cocoa Carlas.', pic: 'c_medic', tier: 'silver', stat: 'medic', goal: 60 },
    { id: 'unwound', name: 'Unwound', text: 'Stop 200 Wind-Up Walters.', pic: 'c_windup', tier: 'silver', stat: 'windup', goal: 200 },
    { id: 'ice', name: 'Brain Freeze', text: 'Freeze 100 burglars solid.', pic: 't_snow1', tier: 'silver', stat: 'ice', goal: 100 },
    { id: 'corn', name: 'Movie Night', text: 'Hit burglars with 3,000 popcorn kernels.', pic: 't_corn1', tier: 'silver', stat: 'corn', goal: 3000 },
    { id: 'rich', name: 'High on the Hog', text: 'Collect 3,000 gears from Piggy Banks.', pic: 't_bank1', tier: 'silver', stat: 'pig', goal: 3000 },
    { id: 'plane', name: 'Frequent Flyer', text: 'Land 250 paper airplanes.', pic: 't_plane1', tier: 'silver', stat: 'plane', goal: 250 },
    { id: 'stars', name: 'Fluffiest Fort in Town', text: 'Earn 3 stars in every room.', pic: 'i_star', tier: 'gold', count: s => Object.values(s.levels).filter(l => l.stars === 3).length, goal: 18 },
    { id: 'owl', name: 'Night Owl', text: 'Win any room on Midnight.', pic: 't_lamp1', tier: 'silver', count: s => Object.values(s.levels).filter(l => l.moon).length, goal: 1 },
    { id: 'moons', name: 'Full Moon', text: 'Win every room on Midnight.', pic: 'i_moon', tier: 'gold', count: s => Object.values(s.levels).filter(l => l.moon).length, goal: 18 },
    { id: 'forms', name: 'Mad Scientist', text: 'Discover all 24 final forms.', pic: 't_boom3', tier: 'gold', count: s => Object.keys(s.forms).length, goal: 24 },
    { id: 'sleep10', name: 'Sleepover', text: 'Last 10 full waves in Sleepover mode.', pic: 'f_theo', tier: 'silver', count: s => Math.max(0, ...Object.values(s.best)), goal: 10 },
    { id: 'sleep20', name: 'Up All Night', text: 'Last 20 full waves in Sleepover mode.', pic: 'f_june', tier: 'gold', count: s => Math.max(0, ...Object.values(s.best)), goal: 20 },
    { id: 'ko5000', name: 'Terror of the Tiptoers', text: 'Fluster 5,000 burglars.', pic: 'f_bossGus', tier: 'gold', stat: 'ko', goal: 5000 },
    { id: 'close', name: 'That Was Close', text: 'Win a room with only 1 or 2 pillows left.', pic: 'i_bone', tier: 'silver', secret: true, on: 'win', check: r => r.pillows <= 2 },
    { id: 'fluff', name: 'Fluff Happens', text: 'Lose the fort. Everybody does once.', pic: 'c_plant', tier: 'bronze', secret: true, stat: 'lost', goal: 1 },
    { id: 'grandpa', name: 'Let Him Sleep', text: 'Poke Grandpa Walt 5 times.', pic: 'c_bossMagic', tier: 'bronze', secret: true, stat: 'poke', goal: 5 }
  ];
})(window.OPF = window.OPF || {});
