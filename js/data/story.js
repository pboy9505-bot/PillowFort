/* STORY: every word of the story lives here, so it is easy to edit.
   scene = which picture to show (see js/art3d/stage.js)
   who   = whose face appears in the dialogue box
   The mystery: somebody called "S." keeps leaving the Bureau helpful notes.
   (It is Grandpa Walt. He was Agent Snooze. Shhh.) */
(function (OPF) {
  OPF.STORY = {
    intro: [
      { scene: 'asleep', text: 'Every grown-up in Maplewick believes the same thing: at eight thirty, the children go to sleep. Grandpa Walt believed it so hard that he was snoring by eight forty-one.' },
      { scene: 'attic', text: 'Upstairs, a flashlight clicked on. This was the headquarters of the Past-Bedtime Bureau. Two agents, one dog, and a rule painted on the wall: grown-ups go to bed, so somebody has to stay up.' },
      { scene: 'van', text: 'Tonight the Bureau was guarding the town Toy Drive. Two hundred and twelve presents. And outside, a van coughed to a stop. The Fumblewick Gang! In nine years of burgling they had stolen one spoon, and it was their own.' },
      { scene: 'ready', text: 'A tin can on a string began to rattle. There was a note inside. "They like the front walk. Use socks. S." Nobody knew who S. was. "Agent Crumbs," said June, "goggles on. Operation: Pillow Fort is a go."' }
    ],
    ending: [
      { scene: 'caught', text: 'The Grab-O-Tron 3000 wobbled, wheezed, and flopped into the biggest pile of pillows it had ever met. Mortimer Fumblewick sat very still. A feather landed on his nose.' },
      { scene: 'friends', text: '"Nobody ever let me into a secret club," he sniffed. Agent Zipper looked at Agent Crumbs. Agent Crumbs looked at the cocoa. "Shoes off," he said. "And you will need a code name." That is how Agent Slippers joined the Bureau.' },
      { scene: 'morning', text: 'By sunrise the gang had loaded every last present into the van, and for once they drove it to the right place. Grandpa Walt yawned and stretched. "Quiet night?" he asked. "Yep," said June. He winked, or possibly blinked.' }
    ],
    levels: [
      { before: [['bossGus', 'Boss says the front door is the way in. Doors are where houses keep their insides.'], ['june', 'Agent Zipper to all units. Burglars on the walkway! Nobody gets a sock past that snowman.'], ['theo', 'Agent Crumbs here. I am all the other units.']], after: [['bossGus', 'I am covered in marshmallow and I regret nothing.'], ['theo', 'Zipper! The van is moving! They are going around to the garage!']] },
      { before: [['bossWheels', 'Step aside, amateurs. I once parked in a single try.'], ['june', 'The garage is where we build everything. If they get in there, the Bureau is out of duct tape.'], ['theo', 'I built a plunger harpoon! Dad is going to need a new plunger!']], after: [['bossWheels', 'My kart is full of slime. My heart is full of shame.'], ['june', 'Do you smell cookies? Somebody is in the kitchen.']] },
      { before: [['bossChef', 'Tonight\'s special is everything you own, lightly packed in a sack.'], ['theo', 'That ficus just blinked at me.'], ['june', 'It is a disguise. The Pedal Spotlight will show us who is who. And if he throws dough at a gadget, give it a few seconds to shake it off.']], after: [['bossChef', 'Two stars. Too much tickling. The marshmallow, however, was divine.'], ['june', 'They are heading for the living room, and Grandpa is asleep in there!']] },
      { before: [['bossMagic', 'Behold! I shall make this family\'s belongings... disappear!'], ['june', 'Two ways in this time. Build where the rugs meet. And quietly. If a grown-up wakes up, the Bureau is finished.'], ['theo', 'There was a new note in my slipper. "He always reappears farther along. S." Who IS that?']], after: [['bossMagic', 'For my final trick, I will vanish. Through this door. On foot.'], ['june', 'Footsteps on the stairs. Crumbs, guard the hall!']] },
      { before: [['bossNap', 'Zzz... mind the step... zzz... bag the silver...'], ['theo', 'He is asleep. He is burgling us ASLEEP.'], ['june', 'Do not wake him. He swings that pillow while he dreams, and any gadget he hits needs a few seconds to recover.']], after: [['bossNap', 'Zzz... five more minutes, Mother...'], ['june', 'That only leaves headquarters. This is it, Crumbs. The real fort.']] },
      { before: [['mort', 'Children! I have come for the toys, and I have brought the Grab-O-Tron 3000. It has claws. It cost me the van\'s heater.'], ['theo', 'We have ducks.'], ['june', 'Everything we have got, everywhere we can put it. This is headquarters. We do not lose headquarters!']], after: [] },
      { before: [['bossDrip', 'Mother Fumblewick sent me. There is a draft in this basement, and it is about to get a leak.'], ['theo', 'He is wearing a bucket.'], ['june', 'He is wearing it well. Watch the floor, some of these burglars dig! And switch on the Tin Can Radio. Gadgets work better when they talk to each other.']], after: [['bossDrip', 'I have been flushed. Professionally.'], ['theo', 'Zipper, somebody is sledding in our yard. Backwards.']] },
      { before: [['bossSled', 'I am Baron von Slush! Champion of the driveway, three winters running!'], ['mort', 'Agent Slippers reporting. Mother always liked him best.'], ['june', 'Three ways in. Hold the middle, and nobody touches the treehouse. That is our backup headquarters.'], ['theo', 'I shook up all the soda.']], after: [['bossSled', 'The hill was steeper than advertised.'], ['mort', 'Mother has friends all over town, I am afraid. Some of them can skate.']] },
      { before: [['bossAxel', 'Ladies, gentlemen and ducks! Tonight I shall land the triple axel, and then I shall land your pillows!'], ['theo', 'He just gave himself a ten.'], ['june', 'Two trails cross on the ice. Build where they meet. And Crumbs? Mind where you point that ray gun.']], after: [['bossAxel', 'I give that landing a two.'], ['theo', 'Zipper? Why are the lights on at school?']] },
      { before: [['bossDodge', 'Drop and give me twenty! Twenty pillows! Let\'s go, let\'s go!'], ['mort', 'He taught me gym. I still cannot climb a rope.'], ['june', 'His dodgeballs jam our gadgets, so spread them out. One throw should not spoil the whole plan.']], after: [['bossDodge', 'Good hustle, agents. Bad day for crime.'], ['theo', 'There is a note in my LOCKER. "Next, a snowplow. Bring airplanes. S."']] },
      { before: [['bossPlow', 'Road\'s closed, kids. I closed it.'], ['theo', 'S. was right! That is the biggest shovel I have ever seen.'], ['june', 'Three roads in, and that blade shrugs off small stuff. The Feather Drill and the Crossbow! This is the last stop before the Toy Shop.']], after: [['bossPlow', 'My plow is stuck in a marshmallow. First time I\'ve had to say that.'], ['mort', 'Agents, I must warn you. If the Plowman has failed, she will come herself.']] },
      { before: [['bossMum', 'Mortimer Aloysius Fumblewick! You put down that cocoa and come home this instant. We are burglars, dear, not SECRET AGENTS.'], ['mort', 'Hello, Mother.'], ['june', 'Agents ready? This is the biggest fort the Bureau has ever built. Hold the Toy Shop!']], after: [] },
      { before: [['bossDuctor', 'Tickets, please! No ticket? Then I shall be taking your pillows as lost property.'], ['mort', 'My whole gang quit burgling. Who is hiring all these new ones?'], ['june', 'That is what we are here to find out. Watch for Cocoa Carla. She calms the others back down, so stop her first.']], after: [['bossDuctor', 'This service has been delayed by feathers.'], ['theo', 'She dropped a ticket. It says "One crate of toys, to the Library."']] },
      { before: [['bossShush', '...shhh.'], ['theo', 'Did you hear something?'], ['june', 'No. That is what worries me. Spotlights and ray guns, agents, or our gadgets will never see her coming.']], after: [['bossShush', 'You have one hundred and six overdue pillows.'], ['theo', 'Look what fell out of this book! It is a photo from 1951. Two boys in a pillow fort. With OUR moon on it.']] },
      { before: [['bossFudge', 'Welcome to my factory! Kindly do not lick the walls. Those are MY walls.'], ['theo', 'Zipper, can we lick the walls?'], ['june', 'After. He is thick as nougat, so bring the Feather Drill and the Crossbow. And I do not think he came alone.']], after: [['bossFudge', 'I have been thoroughly unwrapped.'], ['mort', 'He says a man in white gloves paid him in rare marbles. Never played with. How sad.']] },
      { before: [['bossStilts', 'Step right up! Or don\'t. I\'ll step right over.'], ['theo', 'His legs go on for a whole other person.'], ['june', 'Goo and ducks won\'t touch him up there. Socks, soda and airplanes will.']], after: [['bossStilts', 'It is a very long way down, and I have now seen all of it.'], ['june', 'There is a light in the clock tower. Somebody is up there winding things.']] },
      { before: [['bossTock', 'You are early. Or I am. One of us will be sorry in four seconds.'], ['theo', 'She has a key in her back! Can I turn it?'], ['june', 'No! The more we bother her, the faster she goes. Save the big stuff for the end of the path.']], after: [['bossTock', 'I seem to have run... quite... down.'], ['mort', 'From up here I can see it, agents. The museum. And every light is on.'], ['theo', 'One more note. "He was my best friend once. Be kind when you win. S."']] },
      { before: [['bossPrist', 'Do NOT touch the glass. Do NOT touch the toys. Do NOT touch me, I am in mint condition.'], ['theo', 'That is the other boy in the photo. He is still in his box.'], ['bossMum', 'In my day, dear, a toy without a dent was a toy without a friend.'], ['june', 'Every toy in town is in there, waiting to be played with. Every gadget, every pillow, every agent. Goggles on!']], after: [] }
    ],
    chapter2: [
      { scene: 'morning', text: 'For one whole week the Fumblewick Gang were heroes. They delivered toys. They shoveled walks. Agent Slippers got a library card and a tin can of his very own. It was the happiest week of his life.' },
      { scene: 'scooter', text: 'Then a scooter hummed out of the dark with a basket full of yarn. Mother Fumblewick had read about it in the newspaper. "Honest work," she said, the way you might say "wet socks."' },
      { scene: 'ready', text: 'The tin can rattled. "She will start in the basement. S." June unrolled a fresh blueprint. It was a much bigger blueprint. "She wants her gang back," she said. "Too bad. He is a Bureau man now."' }
    ],
    ending2: [
      { scene: 'tea', text: 'Mother Fumblewick\'s scooter ran out of battery beside the biggest pillow fort in Maplewick. It was very quiet. "Well," she said at last. "Who did the stitching on these?" Agent Crumbs raised his hand.' },
      { scene: 'friends', text: 'By suppertime she had fixed four pillows, knitted Agent Woof a sweater with a moon on it, and told everyone to sit up straight. "You might have called, Mortimer," she said. He passed her the cocoa. "You might have knocked, Mother."' }
    ],
    chapter3: [
      { scene: 'tea', text: 'Twelve quiet nights went by. The Bureau played a lot of cards. Then, on the thirteenth morning, every child in Maplewick opened the toy box and found it empty.' },
      { scene: 'museum', text: 'Across the river stood the Museum of Never Played With. Percival Pristine kept nine thousand toys there, all behind glass, all in perfect condition, and all perfectly bored. He had run out of room. He had not run out of wanting.' },
      { scene: 'ready', text: '"He hired every burglar we ever sent home," said Agent Crumbs. Agent Zipper tightened her goggles and rolled out the longest blueprint yet. "Then we follow the trail right to his front door. This is what the Bureau is for."' }
    ],
    ending3: [
      { scene: 'played', text: 'Percival Pristine sat down on the floor of his museum, box and all. One case was left, with a small tin train inside. "We built a fort once, Walt and I," he said. "I wanted to keep it perfect. So I never went back in." Theo wound up the train and set it down in front of him.' },
      { scene: 'played', text: 'It went around his shoes. It went around Agent Woof. Then it tipped over and got its very first dent, and Percival Pristine laughed so hard that he had to hold on to Agent Slippers. "Wait," said June. "Walt?"' },
      { scene: 'morning', text: 'By morning every toy was home, and the sign across the river said the Museum of Always Played With. Grandpa Walt was first in line. Pinned to his pajamas was a very old badge with a crescent moon on it. It said Agent Snooze. Number 1.' },
      { scene: 'friends', text: '"Quiet night?" he asked. June looked at the badge for a long time. "Yep," she said. "Good," said Grandpa Walt. "Then get some sleep, agents. I will take the next shift." He lasted eleven minutes.' }
    ],
    /* one silly code name and one briefing for each room */
    missions: [
      ['L.A.W.N.', 'Larcenous Adults Walking Nearby', 'Suspects are on the front walk with a sack and no plan. Stop them before the porch.'],
      ['G.A.R.A.G.E.', 'Grown-ups Arriving, Really Awful Go-kart Engine', 'All our duct tape is in there. All of it. Defend the duct tape.'],
      ['C.O.O.K.I.E.', 'Criminals Openly Obsessed, Kitchen Is Endangered', 'Some of the houseplants are not houseplants. Bring a light.'],
      ['S.N.O.R.E.', 'Stay Noiseless Or Rouse Everyone', 'Two ways in and one sleeping grandpa. Whisper your battle cries.'],
      ['H.A.L.L.', 'Halt All Lousy Looters', 'They are upstairs, past the creaky step. They found the creaky step.'],
      ['A.T.T.I.C.', 'All Toys Totally In Crisis', 'This is headquarters. If the attic falls, we have to meet in the bathtub again.'],
      ['D.R.I.P.', 'Dampness Requires Immediate Pillows', 'Something is digging under the laundry. It is not the dog. We checked.'],
      ['S.L.U.S.H.', 'Sledding Lunatic Underestimates Snowy Hill', 'Three trails, one treehouse. The treehouse has the good snacks.'],
      ['S.K.A.T.E.', 'Suspicious Kleptomaniac Attempts Triple Everything', 'The ice is thick. So is the suspect. Defend the pond hut.'],
      ['D.O.D.G.E.', 'Don\'t Obey Dreadful Gym Educators', 'We are at school. At night. On purpose. Let us make it quick.'],
      ['P.L.O.W.', 'Please Leave Our Walkways', 'He has a snowplow. We have a yo-yo. It is basically even.'],
      ['M.O.T.H.E.R.', 'Mortimer\'s Old Tyrant Has Entered, Run!', 'Sit up straight, comb your hair, and defend the Toy Shop.'],
      ['T.R.A.I.N.', 'Tickets Required, Absolutely Including Naps', 'Somebody is shipping toys out of town. Find out where the crates go.'],
      ['S.H.U.S.H.', 'Sneaky Heavy Unreturned Stolen Hardcovers', 'Quietest mission yet. No popcorn in the reading area. Fine, some popcorn.'],
      ['F.U.D.G.E.', 'Factory Under Duke\'s Greedy Eye', 'Do not eat the evidence. Do not let Agent Crumbs near the evidence.'],
      ['C.I.R.C.U.S.', 'Clown In Rather Cumbersome, Unsafe Stilts', 'The suspect is nine feet tall and most of it is trousers.'],
      ['T.I.C.K.', 'Time Is Clearly Kaput', 'The town clock is running fast and so is the burglar inside it.'],
      ['M.I.N.T.', 'Man In Need of Toys', 'Every toy in Maplewick is behind that glass. Bring them home, agents.']
    ],
    /* ranks, by stars and moon badges earned */
    ranks: [[0, 'Cadet'], [6, 'Junior Snooper'], [15, 'Hallway Creeper'], [27, 'Night Watcher'], [40, 'Senior Sneak'], [54, 'Bureau Chief'], [72, 'Legend of Bedtime']]
  };
  OPF.rank = n => OPF.STORY.ranks.filter(r => r[0] <= n).pop()[1];
})(window.OPF = window.OPF || {});
