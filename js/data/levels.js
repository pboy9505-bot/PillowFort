/* LEVELS. The floor is a grid 14 tiles wide and 8 tall.
   paths : corner points [column,row]; -1 and 14 are just off screen
   props : [type, column, row, size] furniture that blocks building
   waves : "type*how many@seconds between+seconds to wait", ~1 = use the 2nd entrance only
   hp    : toughness multiplier, grow = extra toughness each wave */
(function (OPF) {
  OPF.COLS = 14; OPF.ROWS = 8;
  OPF.LEVELS = [
    {
      name: 'The Front Yard', theme: 'yard', gears: 230, hp: 1.65, grow: 0.17,
      paths: [[[-1, 2], [3, 2], [3, 5], [7, 5], [7, 2], [10, 2], [10, 5], [12, 5]]],
      fort: [12, 5],
      props: [['pine', 0, 0, 1], ['pine', 5, 0, 1], ['snowman', 5, 3, 1], ['pine', 1, 5, 1], ['pine', 0, 7, 1], ['mailbox', 1, 3, 1], ['bush', 8, 7, 1], ['bush', 13, 2, 1], ['pine', 12, 0, 1], ['lamppost', 9, 6, 1], ['sled', 5, 7, 1]],
      waves: ['tip*3@3.6', 'tip*9@0.9', 'scoot*7@0.8 tip*7@0.9+3', 'tip*15@0.5 gus*1@1+5', 'gus*3@2.6 scoot*9@0.55+3', 'rain*7@1 tip*12@0.55+3', 'scoot*20@0.38 gus*2@3+3', 'balloon*7@1 rain*8@0.8+4', 'gus*7@1.5 tip*20@0.4+2', 'bossGus*1@1+3 tip*16@0.7 scoot*14@0.6+9']
    },
    {
      name: 'The Garage', theme: 'garage', gears: 230, hp: 1.75, grow: 0.15,
      paths: [[[-1, 6], [2, 6], [2, 1], [6, 1], [6, 6], [10, 6], [10, 3], [12, 3]]],
      fort: [12, 3],
      props: [['car', 7, 2, 2], ['bench', 4, 0, 1], ['tires', 0, 0, 1], ['boxes', 0, 4, 1], ['boxes', 13, 7, 1], ['bike', 4, 4, 1], ['tires', 12, 7, 1], ['cans', 8, 7, 1], ['boxes', 13, 0, 1], ['cans', 0, 7, 1]],
      waves: ['tip*10@0.9', 'scoot*8@0.7 tip*6@1+3', 'rain*5@1.5 tip*6@1', 'gus*3@3 rain*4@1.4+3', 'scoot*16@0.45', 'rain*9@0.9 gus*2@4+4', 'tip*22@0.42', 'gus*5@2.2 scoot*10@0.6+6', 'rain*10@0.8 scoot*12@0.5+4', 'bossWheels*1@1+4 tip*10@0.8 scoot*10@0.8+8']
    },
    {
      name: 'The Kitchen', theme: 'kitchen', gears: 270, hp: 1.85, grow: 0.1354,
      paths: [[[2, -1], [2, 3], [5, 3], [5, 6], [9, 6], [9, 1], [12, 1], [12, 5]]],
      fort: [12, 5],
      props: [['fridge', 0, 0, 1], ['stove', 4, 0, 1], ['table', 6, 3, 2], ['sink', 6, 0, 1], ['stool', 1, 5, 1], ['cookiejar', 0, 7, 1], ['trash', 13, 7, 1], ['stool', 7, 7, 1], ['cookiejar', 10, 4, 1], ['trash', 3, 7, 1]],
      waves: ['tip*12@0.8', 'plant*4@1.8 tip*6@1+2', 'balloon*6@1.2', 'rain*8@0.9 plant*4@1.4+4', 'gus*5@2 balloon*5@1+3', 'scoot*18@0.4 plant*5@1.2+3', 'balloon*10@0.8 rain*6@1+3', 'gus*6@1.8 plant*8@1+2', 'tip*28@0.33', 'balloon*10@0.7 gus*5@2+2 scoot*10@0.5+8', 'bossChef*1@1+4 plant*6@1.2 rain*10@1+6']
    },
    {
      name: 'The Living Room', theme: 'living', gears: 330, hp: 1.75, grow: 0.13,
      paths: [[[-1, 1], [4, 1], [4, 4], [8, 4], [8, 1], [11, 1], [11, 5], [12, 5]], [[-1, 6], [4, 6], [4, 4], [8, 4], [8, 1], [11, 1], [11, 5], [12, 5]]],
      fort: [12, 5],
      props: [['xmastree', 9, 2, 2], ['recliner', 6, 6, 1], ['tv', 6, 0, 1], ['lampstand', 0, 3, 1], ['shelf', 2, 3, 1], ['shelf', 13, 0, 1], ['presents', 9, 6, 1], ['presents', 8, 7, 1], ['lampstand', 13, 2, 1], ['piano', 1, 7, 1]],
      waves: ['tip*14@0.7', 'coat*3@2.6 scoot*6@0.7+3', 'balloon*8@0.9 plant*6@1.1', 'coach*2@3 tip*16@0.55', 'gus*7@1.7', 'coat*6@1.8 rain*6@1+3', 'coach*2@4 scoot*20@0.4', 'balloon*14@0.6 plant*8@0.9+3', 'coach*2@3 gus*8@1.4+1', 'coat*9@1.3 balloon*8@0.8+4', 'rain*16@0.55 coach*3@3 plant*8@0.8+4', 'bossMagic*1@1+4 coat*5@2 tip*16@0.6+4']
    },
    {
      name: 'The Attic', theme: 'attic', gears: 400, hp: 1.85, grow: 0.135,
      paths: [[[-1, 1], [5, 1], [5, 3], [2, 3], [2, 6], [7, 6], [7, 4], [12, 4]], [[14, 1], [9, 1], [9, 6], [12, 6], [12, 4]]],
      fort: [12, 4],
      props: [['trunk', 0, 5, 1], ['rocking', 0, 3, 1], ['boxes', 7, 0, 1], ['mannequin', 3, 0, 1], ['shelf', 13, 7, 1], ['telescope', 11, 2, 1], ['trunk', 4, 5, 1], ['globe', 7, 2, 1], ['boxes', 0, 7, 1], ['trunk', 13, 0, 1]],
      waves: ['tip*18@0.55', 'scoot*20@0.4', 'coach*2@3 rain*12@0.7', 'gus*8@1.4 plant*8@0.9+2', 'balloon*18@0.5', 'coat*10@1.2', 'coach*3@2.5 gus*9@1.2', 'plant*18@0.5 balloon*8@0.8+3', 'coat*8@1.2 scoot*20@0.35+4', 'coach*4@2 rain*20@0.45', 'gus*14@0.9 balloon*12@0.6+4', 'coat*12@0.9 coach*3@3 plant*10@0.8+4', 'tip*50@0.2 gus*8@1.4+3', 'bossGus*2@5 bossWheels*1@1+6 balloon*12@0.8+5', 'bossMort*1@1+5 rain*10@1 coat*6@2.5+8']
    }
  ];
  OPF.DIFFS = {
    cozy: { name: 'Cozy', text: 'Relaxed. Great for little kids.', hp: 0.7, pillows: 25, gears: 1.15 },
    classic: { name: 'Classic', text: 'The real operation.', hp: 1, pillows: 20, gears: 1 },
    midnight: { name: 'Midnight', text: 'Tough! Win for a moon badge worth 1 star.', hp: 1.35, pillows: 12, gears: 1 }
  };
})(window.OPF = window.OPF || {});
