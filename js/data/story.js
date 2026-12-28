/* STORY: every word of the story lives here, so it is easy to edit.
   scene = which picture to show (see js/art/scenes.js)
   who   = whose face appears in the dialogue box */
(function (OPF) {
  OPF.STORY = {
    intro: [
      { scene: 'asleep', text: 'The blizzard buried Maplewick right up to the mailboxes. Mom and Dad were stuck across town until morning, so Grandpa Walt was in charge. Grandpa Walt lasted eleven minutes.' },
      { scene: 'attic', text: 'Up in the attic sat the whole town\'s Toy Drive: two hundred and twelve presents. June and her brother Theo had built the finest pillow fort in history to guard them.' },
      { scene: 'van', text: 'Then a van coughed to a stop outside. The Fumblewick Gang! In nine years of burgling they had stolen one spoon, and it was their own.' },
      { scene: 'ready', text: 'June snapped down her goggles. "Theo, fetch the socks. Biscuit, look fierce. Operation: Pillow Fort is a go."' }
    ],
    ending: [
      { scene: 'caught', text: 'The Grab-O-Tron 3000 wobbled, wheezed, and flopped into the biggest pile of pillows it had ever met. Mortimer Fumblewick sat very still. A feather landed on his nose.' },
      { scene: 'friends', text: '"Nobody ever let me into a pillow fort," he sniffed. June looked at Theo. Theo looked at the cocoa. "Shoes off," said Theo, "and you have to know the password."' },
      { scene: 'morning', text: 'By sunrise the gang had loaded every last present into the van, and for once they drove it to the right place. Grandpa Walt yawned and stretched. "Quiet night?" he asked. "Yep," said June.' }
    ],
    levels: [
      { before: [['bossGus', 'Boss says the front door is the way in. Doors are where houses keep their insides.'], ['june', 'They\'re on the walkway! Hold the front yard. Nobody sets a sock past that snowman.']], after: [['bossGus', 'I am covered in marshmallow and I regret nothing.'], ['theo', 'June! The van is moving! They\'re going around to the garage!']] },
      { before: [['bossWheels', 'Step aside, amateurs. I once parked in a single try.'], ['june', 'We left a cardboard road out from last weekend. They\'ll follow it. Burglars love a road.'], ['theo', 'I made goo! I don\'t remember what\'s in it!']], after: [['bossWheels', 'My kart is full of slime. My heart is full of shame.'], ['june', 'Do you smell cookies? Somebody is in the kitchen.']] },
      { before: [['bossChef', 'Tonight\'s special is everything you own, lightly packed in a sack.'], ['theo', 'That ficus just blinked at me.'], ['june', 'Night-Lights, then. And if he throws dough at our inventions, give them a few seconds to shake it off.']], after: [['bossChef', 'Two stars. Too much tickling. The marshmallow, however, was divine.'], ['june', 'They\'re heading for the living room, and Grandpa is still asleep in there!']] },
      { before: [['bossMagic', 'Behold! I shall make this family\'s belongings... disappear!'], ['june', 'Two ways in this time. Build where the rugs meet.'], ['theo', 'And shhh. Grandpa.']], after: [['bossMagic', 'For my final trick, I will vanish. Through this door. On foot.'], ['june', 'Footsteps on the stairs. Theo, guard the hall!']] },
      { before: [['bossNap', 'Zzz... mind the step... zzz... bag the silver...'], ['theo', 'He is asleep. He is burgling us ASLEEP.'], ['june', 'Don\'t wake him. He swings that pillow while he dreams, and anything it hits needs a few seconds to recover.']], after: [['bossNap', 'Zzz... five more minutes, Mother...'], ['june', 'That only leaves the attic. This is it, Theo. The real fort.']] },
      { before: [['mort', 'Children! I have come for the toys, and I have brought the Grab-O-Tron 3000. It has claws. It cost me the van\'s heater.'], ['theo', 'We have ducks.'], ['june', 'Everything we\'ve got, everywhere we can put it. For the Toy Drive!']], after: [] },
      { before: [['bossDrip', 'Mother Fumblewick sent me. There is a draft in this basement, and it is about to get a leak.'], ['theo', 'He is wearing a bucket.'], ['june', 'He\'s wearing it well. Watch the floor, some of these burglars dig!']], after: [['bossDrip', 'I have been flushed. Professionally.'], ['theo', 'June, somebody is sledding in our yard. Backwards.']] },
      { before: [['bossSled', 'I am Baron von Slush! Champion of the driveway, three winters running!'], ['mort', 'Mother always liked him best.'], ['june', 'Three ways in. Hold the middle, and nobody touches the treehouse.']], after: [['bossSled', 'The hill was steeper than advertised.'], ['mort', 'Mother has friends all over town, I am afraid. Some of them can skate.']] },
      { before: [['bossAxel', 'Ladies, gentlemen and ducks! Tonight I shall land the triple axel, and then I shall land your pillows!'], ['theo', 'He just gave himself a ten.'], ['june', 'Two trails cross on the ice. Build where they meet.']], after: [['bossAxel', 'I give that landing a two.'], ['theo', 'June? Why are the lights on at school?']] },
      { before: [['bossDodge', 'Drop and give me twenty! Twenty pillows! Let\'s go, let\'s go!'], ['mort', 'He taught me gym. I still cannot climb a rope.'], ['june', 'His dodgeballs jam our inventions, so spread them out. One throw shouldn\'t spoil the whole plan.']], after: [['bossDodge', 'Good hustle, kids. Bad day for crime.'], ['june', 'There\'s a snowplow coming down Main Street. Nobody called for a snowplow.']] },
      { before: [['bossPlow', 'Road\'s closed, kids. I closed it.'], ['theo', 'That is the biggest shovel I have ever seen.'], ['june', 'Three roads in, and that blade shrugs off small stuff. Feathers and airplanes! This is the last stop before the Toy Shop.']], after: [['bossPlow', 'My plow is stuck in a marshmallow. First time I\'ve had to say that.'], ['mort', 'Children, I must warn you. If the Plowman has failed, she will come herself.']] },
      { before: [['bossMum', 'Mortimer Aloysius Fumblewick! You put down that cocoa and come home this instant. We are burglars, dear, not DELIVERY people.'], ['mort', 'Hello, Mother.'], ['june', 'Everybody ready? This is the biggest fort we have ever built. Hold the Toy Shop!']], after: [] },
      { before: [['bossDuctor', 'Tickets, please! No ticket? Then I shall be taking your pillows as lost property.'], ['mort', 'My whole gang quit burgling. Who is hiring all these new ones?'], ['june', 'Watch for Cocoa Carla. She calms the others back down, so stop her first.']], after: [['bossDuctor', 'This service has been delayed by feathers.'], ['theo', 'She dropped a ticket. It says "One crate of toys, to the Library."']] },
      { before: [['bossShush', '...shhh.'], ['theo', 'Did you hear something?'], ['june', 'No. That\'s what worries me. Build Night-Lights, or our inventions will never see her coming.']], after: [['bossShush', 'You have one hundred and six overdue pillows.'], ['june', 'Every book in here smells like chocolate. Come on!']] },
      { before: [['bossFudge', 'Welcome to my factory! Kindly do not lick the walls. Those are MY walls.'], ['theo', 'June, can we lick the walls?'], ['june', 'After. He\'s thick as nougat, so bring feathers and airplanes. And I don\'t think he came alone.']], after: [['bossFudge', 'I have been thoroughly unwrapped.'], ['mort', 'He says a man in white gloves paid him in rare marbles. Never played with. How sad.']] },
      { before: [['bossStilts', 'Step right up! Or don\'t. I\'ll step right over.'], ['theo', 'His legs go on for a whole other person.'], ['june', 'Goo and ducks won\'t touch him up there. Socks, popcorn and airplanes will.']], after: [['bossStilts', 'It is a very long way down, and I have now seen all of it.'], ['june', 'There\'s a light in the clock tower. Somebody is up there winding things.']] },
      { before: [['bossTock', 'You are early. Or I am. One of us will be sorry in four seconds.'], ['theo', 'She has a key in her back! Can I turn it?'], ['june', 'No! The more we bother her, the faster she goes. Save the big stuff for the end of the path.']], after: [['bossTock', 'I seem to have run... quite... down.'], ['mort', 'From up here I can see it, children. The museum. And every light is on.']] },
      { before: [['bossPrist', 'Do NOT touch the glass. Do NOT touch the toys. Do NOT touch me, I am in mint condition.'], ['theo', 'He is still in his box.'], ['bossMum', 'In my day, dear, a toy without a dent was a toy without a friend.'], ['june', 'Every toy in town is in there, waiting to be played with. This is the biggest one yet. Let\'s go get them!']], after: [] }
    ],
    chapter2: [
      { scene: 'morning', text: 'For one whole week the Fumblewick Gang were heroes. They delivered toys. They shoveled walks. Mortimer got a library card. It was the happiest week of his life.' },
      { scene: 'scooter', text: 'Then a scooter hummed out of the dark with a basket full of yarn. Mother Fumblewick had read about it in the newspaper. "Honest work," she said, the way you might say "wet socks."' },
      { scene: 'ready', text: 'June unrolled a fresh blueprint. It was a much bigger blueprint. "She wants her gang back," she said. "Too bad. They\'re in our fort now."' }
    ],
    ending2: [
      { scene: 'tea', text: 'Mother Fumblewick\'s scooter ran out of battery beside the biggest pillow fort in Maplewick. It was very quiet. "Well," she said at last. "Who did the stitching on these?" Theo raised his hand.' },
      { scene: 'friends', text: 'By suppertime she had fixed four pillows, knitted Biscuit a sweater, and told everyone to sit up straight. "You might have called, Mortimer," she said. He passed her the cocoa. "You might have knocked, Mother."' }
    ],
    chapter3: [
      { scene: 'tea', text: 'Twelve quiet days went by. Mother Fumblewick started a knitting circle, and Big Gus turned out to be the best at it. Then, on the thirteenth morning, every child in Maplewick opened the toy box and found it empty.' },
      { scene: 'museum', text: 'Across the river stood the Museum of Never Played With. Percival Pristine kept nine thousand toys there, all behind glass, all in perfect condition, and all perfectly bored. He had run out of room. He had not run out of wanting.' },
      { scene: 'ready', text: '"He hired every burglar we ever sent home," said Theo. June tightened her goggles and rolled out the longest blueprint yet. "Then we follow the trail right to his front door. Biscuit, bring the big pillows."' }
    ],
    ending3: [
      { scene: 'played', text: 'Percival Pristine sat down on the floor of his museum, box and all. One case was left, with a small tin train inside. "I was never allowed to touch it," he said. Theo wound it up and set it down in front of him.' },
      { scene: 'played', text: 'It went around his shoes. It went around Biscuit. Then it tipped over and got its very first dent, and Percival Pristine laughed so hard that he had to hold on to Mortimer.' },
      { scene: 'morning', text: 'By morning every toy was home. The sign across the river had been painted over, and it now said the Museum of Always Played With. Grandpa Walt was first in line. "Quiet night?" he asked. "Yep," said June.' }
    ]
  };
})(window.OPF = window.OPF || {});
