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
      { before: [['bossMum', 'Mortimer Aloysius Fumblewick! You put down that cocoa and come home this instant. We are burglars, dear, not DELIVERY people.'], ['mort', 'Hello, Mother.'], ['june', 'Everybody ready? This is the biggest fort we have ever built. Hold the Toy Shop!']], after: [] }
    ],
    chapter2: [
      { scene: 'morning', text: 'For one whole week the Fumblewick Gang were heroes. They delivered toys. They shoveled walks. Mortimer got a library card. It was the happiest week of his life.' },
      { scene: 'scooter', text: 'Then a scooter hummed out of the dark with a basket full of yarn. Mother Fumblewick had read about it in the newspaper. "Honest work," she said, the way you might say "wet socks."' },
      { scene: 'ready', text: 'June unrolled a fresh blueprint. It was a much bigger blueprint. "She wants her gang back," she said. "Too bad. They\'re in our fort now."' }
    ],
    ending2: [
      { scene: 'tea', text: 'Mother Fumblewick\'s scooter ran out of battery beside the biggest pillow fort in Maplewick. It was very quiet. "Well," she said at last. "Who did the stitching on these?" Theo raised his hand.' },
      { scene: 'friends', text: 'By suppertime she had fixed four pillows, knitted Biscuit a sweater, and told everyone to sit up straight. "You might have called, Mortimer," she said. He passed her the cocoa. "You might have knocked, Mother."' }
    ]
  };
})(window.OPF = window.OPF || {});
