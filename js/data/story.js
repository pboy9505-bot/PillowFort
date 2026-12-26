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
      { before: [['bossMagic', 'Behold! I shall make this family\'s belongings... disappear!'], ['june', 'Two ways in this time. Build where the rugs meet.'], ['theo', 'And shhh. Grandpa.']], after: [['bossMagic', 'For my final trick, I will vanish. Through this door. On foot.'], ['june', 'That only leaves the attic. This is it, Theo. The real fort.']] },
      { before: [['mort', 'Children! I have come for the toys, and I have brought the Grab-O-Tron 3000. It has claws. It cost me the van\'s heater.'], ['theo', 'We have ducks.'], ['june', 'Everything we\'ve got, everywhere we can put it. For the Toy Drive!']], after: [] }
    ]
  };
})(window.OPF = window.OPF || {});
