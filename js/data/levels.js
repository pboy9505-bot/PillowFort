/* LEVELS. Each floor is a grid of tiles; size says how big.
   paths : corner points [column,row]; -1 and the far edge are just off screen
   props : [type, column, row, size] furniture that blocks building
   waves : "type*how many@seconds between+seconds to wait", ~1 = use the 2nd entrance only
   hp    : toughness multiplier, grow = extra toughness each wave */
(function (OPF) {
  /* size = [columns, rows]. tut = the square the tutorial points at.
     chapter 2 rooms open after the Attic. */
  OPF.COLS = 16; OPF.ROWS = 9;
  OPF.LEVELS = [
    {
      name: 'The Front Yard', theme: 'yard', size: [16, 9], gears: 240, hp: 1.58, grow: 0.17, tut: [4, 5],
      paths: [[[-1, 2], [3, 2], [3, 6], [6, 6], [6, 2], [9, 2], [9, 6], [12, 6], [12, 3], [14, 3]]],
      fort: [14, 3],
      props: [['pine', 0, 0, 1], ['pine', 7, 0, 1], ['snowman', 5, 3, 1], ['pine', 1, 5, 1], ['pine', 0, 8, 1], ['mailbox', 1, 3, 1], ['bush', 8, 8, 1], ['pine', 15, 0, 1], ['lamppost', 14, 6, 1], ['sled', 5, 8, 1], ['bush', 11, 1, 1], ['pine', 15, 8, 1]],
      waves: ['tip*3@3.6', 'tip*9@0.9', 'scoot*7@0.8 tip*7@0.9+3', 'tip*15@0.5 gus*1@1+5', 'gus*3@2.6 scoot*9@0.55+3', 'rain*7@1 tip*12@0.55+3', 'scoot*20@0.38 gus*2@3+3', 'balloon*7@1 rain*8@0.8+4', 'gus*7@1.5 tip*20@0.4+2', 'bossGus*1@1+3 tip*16@0.7 scoot*14@0.6+9']
    },
    {
      name: 'The Garage', theme: 'garage', size: [17, 9], gears: 270, hp: 2.06, grow: 0.15,
      paths: [[[-1, 7], [2, 7], [2, 1], [7, 1], [7, 4], [5, 4], [5, 7], [12, 7], [12, 4], [10, 4], [10, 1], [15, 1], [15, 4]]],
      fort: [15, 4],
      props: [['car', 8, 2, 2], ['bench', 4, 0, 1], ['tires', 0, 0, 1], ['boxes', 0, 4, 1], ['boxes', 16, 8, 1], ['bike', 3, 8, 1], ['tires', 14, 8, 1], ['cans', 8, 5, 1], ['boxes', 16, 0, 1], ['cans', 0, 8, 1], ['cans', 13, 2, 1]],
      waves: ['tip*12@0.8', 'scoot*9@0.65 tip*8@0.9+3', 'rain*7@1.2 tip*8@0.8', 'gus*3@2.8 rain*6@1.1+3', 'scoot*22@0.38', 'wrap*4@2.2 tip*12@0.6+3', 'rain*12@0.75 gus*3@3+4', 'tip*30@0.33', 'gus*6@2 scoot*14@0.5+6', 'wrap*7@1.6 rain*8@0.8+4', 'rain*14@0.6 scoot*18@0.4+4', 'bossWheels*1@1+4 tip*14@0.7 scoot*14@0.7+8']
    },
    {
      name: 'The Kitchen', theme: 'kitchen', size: [17, 10], gears: 300, hp: 1.64, grow: 0.14,
      paths: [[[3, -1], [3, 2], [1, 2], [1, 7], [5, 7], [5, 3], [9, 3], [9, 8], [12, 8], [12, 1], [15, 1], [15, 6]]],
      fort: [15, 6],
      props: [['fridge', 0, 0, 1], ['stove', 5, 0, 1], ['table', 6, 4, 2], ['sink', 7, 0, 1], ['stool', 3, 5, 1], ['cookiejar', 0, 9, 1], ['trash', 16, 9, 1], ['stool', 7, 9, 1], ['cookiejar', 13, 6, 1], ['trash', 3, 9, 1], ['stool', 10, 1, 1]],
      waves: ['tip*14@0.7', 'plant*5@1.6 tip*8@0.9+2', 'balloon*8@1', 'rain*10@0.8 plant*5@1.3+4', 'gus*6@1.8 balloon*6@0.9+3', 'scoot*24@0.33 plant*6@1.1+3', 'wrap*8@1.4 tip*12@0.5+3', 'balloon*13@0.65 rain*8@0.9+3', 'gus*7@1.6 plant*10@0.9+2', 'tip*36@0.27', 'balloon*12@0.6 gus*6@1.8+2 scoot*14@0.4+8', 'wrap*10@1.1 rain*14@0.6+4', 'bossChef*1@1+4 plant*8@1.1 rain*12@0.9+6']
    },
    {
      name: 'The Living Room', theme: 'living', size: [18, 10], gears: 350, hp: 1.48, grow: 0.13,
      paths: [[[-1, 1], [5, 1], [5, 4], [9, 4], [9, 1], [14, 1], [14, 4], [11, 4], [11, 8], [16, 8], [16, 4]], [[-1, 8], [5, 8], [5, 4], [9, 4], [9, 1], [14, 1], [14, 4], [11, 4], [11, 8], [16, 8], [16, 4]]],
      fort: [16, 4],
      props: [['xmastree', 11, 2, 2], ['recliner', 7, 6, 1], ['tv', 7, 0, 1], ['lampstand', 0, 4, 1], ['shelf', 2, 3, 1], ['shelf', 17, 0, 1], ['presents', 13, 6, 1], ['presents', 8, 9, 1], ['lampstand', 17, 7, 1], ['piano', 1, 9, 1], ['presents', 3, 6, 1]],
      waves: ['tip*16@0.6', 'coat*4@2.4 scoot*8@0.6+3', 'balloon*10@0.8 plant*8@1', 'coach*2@3 tip*20@0.45', 'gus*8@1.5', 'coat*8@1.5 rain*8@0.9+3', 'coach*2@4 scoot*26@0.32', 'balloon*18@0.5 plant*10@0.8+3', 'digger*8@1.2 tip*14@0.5+3', 'coach*3@3 gus*9@1.3+1', 'coat*12@1.1 balloon*10@0.7+4', 'rain*20@0.45 coach*3@3 plant*10@0.7+4', 'digger*12@0.8 wrap*8@1.3+3', 'bossMagic*1@1+4 coat*7@1.8 tip*20@0.5+4']
    },
    {
      name: 'The Upstairs Hall', theme: 'upstairs', size: [18, 11], gears: 420, hp: 1.64, grow: 0.13,
      paths: [[[-1, 9], [4, 9], [4, 6], [1, 6], [1, 1], [6, 1], [6, 4], [8, 4], [8, 9], [13, 9], [13, 6], [11, 6], [11, 1], [16, 1], [16, 6]]],
      fort: [16, 6],
      props: [['bed', 3, 3, 2], ['dresser', 3, 0, 1], ['toybox', 6, 7, 1], ['clock', 8, 0, 1], ['nightlamp', 13, 3, 1], ['toybox', 14, 9, 1], ['shelf', 13, 0, 1], ['rocking', 0, 8, 1], ['dresser', 17, 0, 1], ['teddy', 10, 7, 1], ['nightlamp', 0, 0, 1], ['teddy', 17, 10, 1]],
      waves: ['tip*20@0.5', 'digger*8@1.1 scoot*12@0.5+3', 'wrap*8@1.3 tip*14@0.5+3', 'gus*9@1.3 coach*2@4+2', 'balloon*22@0.42', 'coat*10@1.2 rain*10@0.8+3', 'plant*18@0.5 scoot*18@0.4+4', 'digger*16@0.6 coach*3@3', 'gus*12@1.1 wrap*8@1.3+4', 'tip*46@0.22', 'coat*14@0.9 balloon*14@0.6+4', 'rain*26@0.38 coach*4@2.5+2', 'wrap*16@0.8 plant*14@0.7+4', 'gus*14@1 digger*16@0.7+4', 'bossNap*1@1+4 coat*8@1.6 tip*24@0.5+5']
    },
    {
      name: 'The Attic', theme: 'attic', size: [19, 11], gears: 430, hp: 1.5, grow: 0.135,
      paths: [[[-1, 1], [6, 1], [6, 4], [2, 4], [2, 8], [9, 8], [9, 5], [17, 5]], [[19, 1], [9, 1], [9, 3], [13, 3], [13, 9], [16, 9], [16, 5], [17, 5]]],
      fort: [17, 5],
      props: [['trunk', 0, 6, 1], ['rocking', 0, 3, 1], ['boxes', 7, 0, 1], ['mannequin', 3, 0, 1], ['shelf', 18, 10, 1], ['telescope', 15, 2, 1], ['trunk', 5, 6, 1], ['globe', 7, 3, 1], ['boxes', 0, 10, 1], ['trunk', 18, 0, 1], ['mannequin', 11, 7, 1], ['boxes', 6, 10, 1]],
      waves: ['tip*22@0.5', 'scoot*24@0.35', 'coach*2@3 rain*14@0.6', 'gus*9@1.3 plant*10@0.8+2', 'balloon*22@0.42', 'coat*12@1.1', 'digger*12@0.8 tip*16@0.4+3', 'coach*3@2.5 gus*10@1.1', 'plant*20@0.45 balloon*10@0.7+3', 'wrap*12@1 scoot*20@0.35+4', 'coat*10@1.1 scoot*24@0.3+4', 'coach*4@2 rain*24@0.4', 'gus*15@0.9 balloon*14@0.55+4', 'coat*14@0.8 coach*3@3 digger*10@0.8+4', 'tip*60@0.17 gus*9@1.3+3', 'bossGus*2@5 bossWheels*1@1+6 balloon*14@0.7+5', 'bossMort*1@1+5 rain*12@0.9 coat*8@2.2+8']
    },
    {
      name: 'The Basement', theme: 'basement', chapter: 2, size: [18, 11], gears: 480, hp: 3.2, grow: 0.18,
      paths: [[[-1, 9], [16, 9], [16, 1], [1, 1], [1, 6], [13, 6], [13, 4], [5, 4]]],
      fort: [5, 4],
      props: [['washer', 3, 0, 1], ['washer', 4, 0, 1], ['furnace', 9, 2, 2], ['laundry', 3, 7, 1], ['shelf', 13, 0, 1], ['boxes', 0, 7, 1], ['cans', 8, 10, 1], ['laundry', 14, 2, 1], ['trunk', 17, 10, 1], ['boxes', 17, 0, 1], ['tires', 0, 10, 1], ['laundry', 10, 7, 1]],
      waves: ['digger*10@1', 'tip*30@0.33 gus*3@3+4', 'wrap*10@1.2 scoot*14@0.5+3', 'rain*22@0.5', 'digger*14@0.7 coach*3@3', 'gus*14@1.1', 'scoot*40@0.22', 'coat*14@1 digger*8@1+4', 'plant*20@0.5 wrap*10@1.1+3', 'balloon*26@0.4', 'coach*4@2.4 gus*14@1', 'digger*26@0.45', 'wrap*18@0.8 rain*20@0.45+4', 'coat*20@0.7 coach*4@2.5', 'tip*70@0.15 gus*10@1.4+4', 'bossDrip*1@1+4 digger*16@0.9 rain*16@0.8+6']
    },
    {
      name: 'The Backyard', theme: 'backyard', chapter: 2, size: [20, 11], gears: 540, hp: 2.5, grow: 0.19,
      paths: [[[-1, 2], [4, 2], [4, 5], [8, 5], [8, 1], [12, 1], [12, 9], [16, 9], [16, 5], [18, 5]], [[-1, 8], [4, 8], [4, 5], [8, 5], [8, 1], [12, 1], [12, 9], [16, 9], [16, 5], [18, 5]], [[20, 1], [14, 1], [14, 7], [12, 7], [12, 9], [16, 9], [16, 5], [18, 5]]],
      fort: [18, 5],
      props: [['treehouse', 9, 6, 2], ['swing', 1, 5, 1], ['pine', 0, 0, 1], ['pine', 6, 0, 1], ['snowman', 6, 3, 1], ['pine', 0, 10, 1], ['bush', 7, 9, 1], ['lamppost', 10, 3, 1], ['pine', 19, 10, 1], ['sled', 18, 8, 1], ['pine', 18, 0, 1], ['bush', 2, 10, 1], ['lamppost', 6, 7, 1]],
      waves: ['scoot*24@0.4', 'balloon*18@0.6', 'tip*40@0.25 rain*10@1+4', 'gus*14@1.1', 'digger*16@0.7 scoot*20@0.4+3', 'coat*16@0.9', 'balloon*24@0.4 plant*14@0.7+4', 'coach*5@2 rain*26@0.4', 'wrap*18@0.8', 'gus*16@0.9 digger*14@0.8+3', 'scoot*56@0.17', 'coat*18@0.8 balloon*20@0.5+4', 'coach*5@2 wrap*18@0.8+2', 'plant*34@0.3 gus*12@1.2+3', 'tip*80@0.13 digger*18@0.7+4', 'bossGus*3@4 coach*5@2+3', 'bossSled*1@1+4 scoot*30@0.5 balloon*18@0.8+6']
    },
    {
      name: 'The Frozen Pond', theme: 'pond', chapter: 2, size: [20, 12], gears: 560, hp: 2.9, grow: 0.17,
      paths: [[[-1, 2], [8, 2], [8, 9], [2, 9], [2, 5], [13, 5], [13, 1], [18, 1], [18, 8]], [[11, 12], [11, 8], [15, 8], [15, 3], [18, 3], [18, 8]]],
      fort: [18, 8],
      props: [['hut', 4, 6, 2], ['goal', 10, 2, 1], ['parkbench', 5, 0, 1], ['pine', 0, 0, 1], ['snowman', 11, 6, 1], ['pine', 0, 11, 1], ['lamppost', 9, 7, 1], ['bush', 6, 11, 1], ['pine', 19, 11, 1], ['parkbench', 16, 10, 1], ['lamppost', 16, 5, 1], ['pine', 9, 0, 1], ['pine', 0, 7, 1]],
      waves: ['scoot*26@0.38', 'rain*16@0.7 tip*16@0.5+3', 'digger*14@0.8 balloon*12@0.7+3', 'gus*14@1.1', 'coat*16@0.9', 'scoot*44@0.21', 'wrap*16@0.9 coach*4@2.5', 'balloon*30@0.35', 'plant*26@0.4 gus*8@1.6+4', 'digger*26@0.45', 'rain*36@0.28 coach*5@2', 'coat*20@0.7 scoot*26@0.35+5', 'wrap*22@0.65 balloon*18@0.6+4', 'gus*22@0.8', 'tip*86@0.13 coach*5@2.2', 'bossSled*1@1 digger*20@0.6+4', 'bossAxel*1@1+4 scoot*34@0.42 coat*10@1.8+8']
    },
    {
      name: 'The School Gym', theme: 'gym', chapter: 2, size: [20, 12], gears: 600, hp: 4, grow: 0.18,
      paths: [[[-1, 1], [3, 1], [3, 10], [6, 10], [6, 1], [9, 1], [9, 10], [12, 10], [12, 1], [15, 1], [15, 10], [18, 10], [18, 5]], [[9, -1], [9, 10], [12, 10], [12, 1], [15, 1], [15, 10], [18, 10], [18, 5]]],
      fort: [18, 5],
      props: [['hoop', 0, 5, 1], ['bleachers', 0, 7, 2], ['ballrack', 5, 0, 1], ['trophycase', 11, 0, 1], ['vault', 4, 5, 1], ['ballrack', 7, 11, 1], ['vault', 11, 5, 1], ['trophycase', 17, 0, 1], ['hoop', 14, 5, 1], ['ballrack', 1, 11, 1], ['vault', 17, 8, 1], ['ballrack', 13, 11, 1]],
      waves: ['tip*50@0.22', 'gus*16@1 rain*14@0.7+3', 'coach*6@1.8 scoot*30@0.3', 'wrap*20@0.7', 'digger*26@0.45', 'balloon*36@0.28', 'coat*24@0.65', 'gus*20@0.8 coach*5@2.2', 'plant*36@0.28 wrap*12@1.1+4', 'scoot*70@0.13', 'digger*30@0.4 rain*24@0.4+4', 'coach*8@1.4 coat*18@0.8', 'balloon*34@0.3 gus*16@1+3', 'wrap*32@0.45', 'tip*110@0.1 digger*20@0.6+4', 'gus*30@0.6 coach*6@2', 'bossWheels*2@5 bossDrip*1@1+3 scoot*30@0.4+6', 'bossDodge*1@1+4 coach*8@2 gus*18@1+6']
    },
    {
      name: 'Main Street', theme: 'street', chapter: 2, size: [22, 12], gears: 650, hp: 3.9, grow: 0.16,
      paths: [[[-1, 3], [6, 3], [6, 6], [2, 6], [2, 9], [10, 9], [10, 6], [14, 6], [14, 9], [19, 9]], [[10, -1], [10, 3], [14, 3], [14, 6], [14, 9], [19, 9]], [[22, 2], [18, 2], [18, 6], [14, 6], [14, 9], [19, 9]]],
      fort: [19, 9],
      props: [['store', 2, 0, 2], ['store', 7, 0, 2], ['store', 15, 0, 2], ['car', 5, 7, 2], ['hydrant', 4, 5, 1], ['lamppost', 8, 4, 1], ['parkbench', 0, 7, 1], ['lamppost', 12, 1, 1], ['mailbox', 16, 4, 1], ['pine', 0, 11, 1], ['snowman', 12, 11, 1], ['lamppost', 16, 11, 1], ['pine', 21, 5, 1], ['parkbench', 20, 0, 1], ['hydrant', 12, 8, 1]],
      waves: ['tip*30@0.4', 'scoot*24@0.4 rain*8@1.1+4', 'coat*10@1.2 digger*8@1.2+3', 'gus*12@1.1', 'balloon*24@0.42', 'wrap*16@0.8 coach*4@2.5', 'plant*26@0.4 scoot*24@0.35+4', 'digger*26@0.45', 'coat*20@0.7', 'coach*6@1.8 gus*16@0.9', 'rain*40@0.25 balloon*16@0.7+4', 'tip*96@0.12', 'wrap*28@0.5 digger*18@0.7+4', 'gus*24@0.7 coat*14@1+4', 'scoot*80@0.12 coach*6@2', 'balloon*40@0.25 plant*30@0.35+4', 'coat*28@0.5 wrap*20@0.7+5', 'bossMagic*1@1 bossSled*1@1+4 digger*24@0.5+5', 'bossPlow*1@1+4 gus*20@0.9 rain*30@0.4+7']
    },
    {
      name: 'The Toy Shop', theme: 'shop', chapter: 2, size: [22, 12], gears: 900, hp: 1.98, grow: 0.15,
      paths: [[[-1, 2], [6, 2], [6, 5], [2, 5], [2, 9], [9, 9], [9, 6], [11, 6], [11, 3]], [[22, 2], [16, 2], [16, 5], [20, 5], [20, 9], [13, 9], [13, 6], [11, 6], [11, 3]]],
      fort: [11, 3],
      props: [['carousel', 4, 7, 2], ['rocket', 17, 7, 2], ['toyshelf', 1, 0, 1], ['toyshelf', 4, 0, 1], ['toyshelf', 17, 0, 1], ['toyshelf', 20, 0, 1], ['presents', 8, 1, 1], ['presents', 14, 1, 1], ['teddy', 0, 7, 1], ['teddy', 21, 11, 1], ['globe', 11, 9, 1], ['rocking', 0, 11, 1], ['register', 11, 11, 1], ['teddy', 4, 3, 1], ['presents', 18, 3, 1]],
      waves: ['tip*24@0.5', 'scoot*22@0.45', 'coat*6@2.2', 'gus*8@1.5 rain*8@1+4', 'gus*18@0.9', 'digger*22@0.5 coach*4@2.5', 'balloon*34@0.3', 'plant*30@0.35 coat*10@1.2+4', 'coach*6@1.8 gus*16@1', 'wrap*24@0.6', 'tip*90@0.12', 'digger*24@0.5 balloon*24@0.45+3', 'coat*26@0.6 coach*5@2', 'rain*40@0.25 wrap*16@0.9+4', 'gus*26@0.7 scoot*40@0.25+5', 'bossChef*1@1 bossMagic*1@1+3 plant*20@0.6+4', 'coat*30@0.5 digger*24@0.6+4', 'tip*110@0.1 coach*6@2 wrap*16@0.9+5', 'bossDrip*1@1 bossSled*1@1+5 gus*16@1.1+5', 'bossMum*1@1+5 raccoon*50@0.5 coat*16@1.4+8 wrap*14@1.4+12']
    },
    {
      name: 'The Train Station', theme: 'station', chapter: 3, size: [20, 12], gears: 700, hp: 3.34, grow: 0.17,
      paths: [[[-1, 2], [15, 2], [15, 5], [4, 5], [4, 9], [17, 9]], [[-1, 7], [4, 7], [4, 9], [17, 9]]],
      fort: [17, 9],
      props: [['engine', 8, 6, 2], ['booth', 17, 1, 2], ['luggage', 2, 3, 1], ['waitbench', 6, 3, 1], ['luggage', 14, 7, 1], ['signal', 1, 6, 1], ['waitbench', 18, 6, 1], ['trunk', 0, 10, 1], ['luggage', 8, 11, 1], ['signal', 16, 4, 1], ['waitbench', 3, 0, 1], ['luggage', 10, 0, 1], ['signal', 13, 0, 1], ['trunk', 19, 11, 1]],
      waves: ['tip*40@0.28', 'windup*16@0.8', 'scoot*40@0.22 rain*12@0.8+4', 'gus*18@0.9', 'medic*4@2.5 tip*40@0.25', 'digger*26@0.45 balloon*14@0.8+4', 'wrap*24@0.6', 'windup*28@0.45 coach*4@2.5', 'coat*24@0.65', 'medic*6@2 gus*18@0.9', 'balloon*40@0.24', 'scoot*80@0.12 medic*4@2.5', 'rain*40@0.25 windup*20@0.6+4', 'digger*32@0.38 wrap*14@1+4', 'coat*28@0.55 coach*5@2.2', 'gus*28@0.65 medic*6@2', 'bossWheels*2@4 windup*30@0.4+4', 'bossDuctor*1@1+4 scoot*40@0.35 gus*14@1.3+7']
    },
    {
      name: 'The Library', theme: 'library', chapter: 3, size: [20, 12], gears: 740, hp: 3.35, grow: 0.17,
      paths: [[[-1, 1], [5, 1], [5, 8], [9, 8], [9, 3], [13, 3], [13, 10], [18, 10], [18, 5]], [[20, 1], [16, 1], [16, 7], [13, 7], [13, 10], [18, 10], [18, 5]]],
      fort: [18, 5],
      props: [['readtable', 2, 4, 2], ['readtable', 2, 9, 2], ['bookstack', 0, 3, 1], ['shelf', 7, 0, 1], ['shelf', 10, 0, 1], ['shelf', 13, 0, 1], ['cardcat', 18, 0, 1], ['bookstack', 7, 5, 1], ['globe', 11, 6, 1], ['armchair', 11, 9, 1], ['cardcat', 2, 0, 1], ['bookstack', 10, 11, 1], ['globe', 15, 3, 1], ['armchair', 7, 10, 1], ['bookstack', 19, 8, 1], ['cardcat', 0, 7, 1]],
      waves: ['plant*20@0.5', 'tip*50@0.2 digger*8@1.2+4', 'windup*24@0.5', 'wrap*20@0.7 medic*3@3', 'coat*22@0.7', 'rain*40@0.25', 'gus*22@0.8 medic*4@2.5', 'plant*40@0.25 coach*5@2', 'digger*32@0.38', 'balloon*38@0.26 windup*16@0.8+4', 'scoot*90@0.11', 'medic*8@1.5 coat*22@0.7', 'wrap*32@0.45', 'gus*26@0.7 rain*30@0.4+4', 'windup*44@0.28 coach*6@2', 'digger*30@0.4 plant*30@0.4+4', 'tip*130@0.085 medic*8@1.6', 'bossMagic*1@1 bossNap*1@1+4 plant*24@0.5+5', 'bossShush*1@1+4 coat*18@1.1 wrap*16@1.2+7']
    },
    {
      name: 'The Candy Factory', theme: 'candy', chapter: 3, size: [21, 12], gears: 900, hp: 3, grow: 0.17,
      paths: [[[-1, 10], [3, 10], [3, 2], [7, 2], [7, 7], [12, 7], [12, 2], [18, 2], [18, 8]], [[9, 12], [9, 10], [15, 10], [15, 5], [18, 5], [18, 8]]],
      fort: [18, 8],
      props: [['vat', 9, 3, 2], ['mixer', 4, 8, 2], ['gumball', 5, 5, 1], ['lollies', 1, 4, 1], ['candycane', 5, 0, 1], ['cupcakes', 13, 0, 1], ['gumball', 16, 0, 1], ['lollies', 13, 8, 1], ['candycane', 17, 11, 1], ['cupcakes', 0, 0, 1], ['gumball', 20, 3, 1], ['lollies', 12, 11, 1], ['candycane', 1, 11, 1], ['cupcakes', 20, 11, 1], ['candycane', 14, 4, 1]],
      waves: ['scoot*36@0.3', 'gus*12@1.2 tip*20@0.5+3', 'windup*18@0.65', 'wrap*16@0.8 coach*3@3', 'balloon*30@0.34', 'medic*5@2 gus*20@0.8', 'coat*26@0.6', 'digger*34@0.36', 'rain*46@0.22 medic*5@2.2', 'windup*40@0.3 scoot*30@0.4+4', 'plant*44@0.23', 'wrap*34@0.42 medic*5@2.2', 'gus*30@0.6 coach*6@2', 'balloon*44@0.22 coat*16@1+4', 'scoot*110@0.09', 'digger*36@0.34 windup*24@0.6+4', 'coat*34@0.45 medic*8@1.6', 'bossChef*2@4 bossDrip*1@1+3 wrap*20@0.7+5', 'bossFudge*1@1+4 gus*24@0.8 medic*6@2.4+7']
    },
    {
      name: 'The Winter Carnival', theme: 'carnival', chapter: 3, size: [22, 12], gears: 820, hp: 2.26, grow: 0.17,
      paths: [[[-1, 3], [4, 3], [4, 8], [8, 8], [8, 5], [12, 5], [12, 9], [19, 9], [19, 5]], [[15, -1], [15, 2], [12, 2], [12, 5], [12, 9], [19, 9], [19, 5]], [[6, 12], [6, 8], [8, 8], [8, 5], [12, 5], [12, 9], [19, 9], [19, 5]]],
      fort: [19, 5],
      props: [['ferris', 1, 5, 2], ['bigtop', 18, 1, 2], ['bigtop', 8, 1, 2], ['popcart', 6, 3, 1], ['strongbell', 10, 7, 1], ['balloons', 14, 7, 1], ['popcart', 15, 11, 1], ['balloons', 2, 10, 1], ['bigtop', 15, 5, 2], ['lamppost', 6, 6, 1], ['lamppost', 17, 4, 1], ['pine', 0, 0, 1], ['pine', 21, 11, 1], ['snowman', 10, 11, 1], ['strongbell', 21, 8, 1], ['balloons', 6, 0, 1]],
      waves: ['tip*60@0.18', 'balloon*30@0.35', 'windup*28@0.42 rain*14@0.8+4', 'gus*22@0.8', 'coat*24@0.65 medic*4@2.5', 'scoot*70@0.13', 'wrap*28@0.5 coach*5@2.2', 'digger*36@0.34', 'balloon*46@0.21 medic*5@2.2', 'plant*46@0.22 gus*12@1.2+4', 'windup*48@0.25', 'coat*34@0.45 coach*6@2', 'medic*10@1.2 rain*44@0.24', 'gus*34@0.52', 'tip*140@0.075 wrap*20@0.8+4', 'digger*40@0.3 balloon*30@0.4+4', 'scoot*120@0.08 windup*30@0.45+4', 'bossAxel*1@1 bossSled*1@1+3 balloon*36@0.35+5', 'coat*40@0.38 medic*10@1.4', 'bossStilts*1@1+4 balloon*34@0.5 gus*22@0.9+7']
    },
    {
      name: 'The Clock Tower', theme: 'clock', chapter: 3, size: [20, 12], gears: 860, hp: 5.05, grow: 0.17,
      paths: [[[5, 12], [5, 10], [2, 10], [2, 4], [15, 4], [15, 7], [10, 7]], [[-1, 4], [15, 4], [15, 7], [10, 7]], [[20, 1], [18, 1], [18, 10], [2, 10], [2, 4], [15, 4], [15, 7], [10, 7]]],
      fort: [10, 7],
      props: [['bigcog', 7, 5, 2], ['bigcog', 16, 2, 2], ['cog', 4, 6, 1], ['bell', 12, 2, 1], ['lever', 0, 3, 1], ['weights', 0, 7, 1], ['cog', 9, 2, 1], ['weights', 5, 2, 1], ['lever', 16, 5, 1], ['cog', 13, 9, 1], ['bell', 4, 8, 1], ['cog', 7, 9, 1], ['lever', 19, 0, 1], ['weights', 19, 11, 1], ['cog', 0, 11, 1], ['bell', 12, 11, 1]],
      waves: ['windup*24@0.5', 'digger*30@0.4', 'gus*22@0.8 medic*4@2.5', 'scoot*80@0.12', 'wrap*30@0.48 coach*5@2.2', 'coat*30@0.52', 'balloon*46@0.21 windup*20@0.6+4', 'rain*50@0.2 medic*6@2', 'windup*52@0.23', 'gus*34@0.52 coach*6@2', 'plant*50@0.2 digger*20@0.6+4', 'medic*12@1 wrap*30@0.5', 'tip*150@0.07', 'coat*38@0.4 windup*30@0.45+4', 'digger*44@0.27 medic*8@1.6', 'balloon*54@0.18 gus*20@0.9+4', 'scoot*130@0.075 coach*8@1.6', 'bossDodge*1@1 bossNap*1@1+3 windup*40@0.35+5', 'gus*40@0.44 wrap*30@0.55+4', 'bossTock*1@1+4 windup*50@0.32 medic*8@2+7']
    },
    {
      name: 'The Museum of Never Played With', short: 'The Museum', theme: 'museum', chapter: 3, size: [22, 12], gears: 1100, hp: 3, grow: 0.17,
      paths: [[[-1, 10], [4, 10], [4, 6], [1, 6], [1, 2], [7, 2], [7, 9], [11, 9], [11, 6], [15, 6]], [[22, 1], [14, 1], [14, 4], [20, 4], [20, 10], [11, 10], [11, 6], [15, 6]], [[4, -1], [4, 2], [7, 2], [7, 9], [11, 9], [11, 6], [15, 6]]],
      fort: [15, 6],
      props: [['dino', 17, 6, 2], ['showcase', 3, 4, 1], ['showcase', 9, 7, 1], ['showcase', 9, 3, 1], ['showcase', 13, 8, 1], ['ropes', 0, 0, 1], ['bust', 9, 0, 1], ['bust', 12, 0, 1], ['showcase', 18, 9, 1], ['bust', 6, 11, 1], ['pedestal', 9, 11, 1], ['showcase', 13, 11, 1], ['pedestal', 13, 3, 1], ['bust', 0, 8, 1], ['pedestal', 2, 8, 1], ['showcase', 21, 7, 1], ['ropes', 18, 2, 1], ['pedestal', 5, 7, 1], ['bust', 21, 11, 1]],
      waves: ['tip*50@0.24', 'windup*20@0.6', 'gus*16@1 coach*3@3', 'balloon*34@0.3', 'coat*30@0.52 medic*5@2.2', 'digger*40@0.3', 'wrap*36@0.4 windup*20@0.7+4', 'scoot*120@0.08', 'medic*10@1.2 gus*30@0.6', 'rain*56@0.18 plant*30@0.4+4', 'coat*40@0.38 coach*7@1.8', 'windup*60@0.2', 'balloon*56@0.17 wrap*24@0.7+4', 'digger*48@0.25 medic*8@1.6', 'gus*44@0.4', 'tip*180@0.06 coat*24@0.8+5', 'bossDuctor*1@1 bossShush*1@1+3 windup*36@0.4+6', 'scoot*130@0.075 medic*10@1.4', 'bossFudge*1@1 bossStilts*1@1+8 gus*24@0.8+10', 'wrap*44@0.35 coach*8@1.6 balloon*40@0.35+4', 'bossPrist*1@1+5 windup*50@0.4 coat*24@1+8 medic*10@2+10']
    }
  ];
  OPF.DIFFS = {
    cozy: { name: 'Cozy', text: 'Relaxed. Great for little kids.', hp: 0.7, pillows: 25, gears: 1.15 },
    classic: { name: 'Classic', text: 'The real operation.', hp: 1, pillows: 20, gears: 1 },
    midnight: { name: 'Midnight', text: 'Tough! Win for a moon badge worth 1 star.', hp: 1.35, pillows: 12, gears: 1 }
  };
  /* chapters: which story scenes play before and after each one. "from" and "to" are worked out below */
  OPF.CHAPTERS = [
    { name: 'The Toy Drive', end: 'ending', done: 'ended' },
    { name: 'Mother Knows Best', intro: 'chapter2', seen: 'ch2', end: 'ending2', done: 'ended2' },
    { name: 'Hands Off!', intro: 'chapter3', seen: 'ch3', end: 'ending3', done: 'ended3' }
  ];
  OPF.CHAPTERS.forEach((c, i) => { const of = OPF.LEVELS.map((l, k) => (l.chapter || 1) === i + 1 ? k : -1).filter(k => k >= 0); c.from = of[0]; c.to = of[of.length - 1]; });
})(window.OPF = window.OPF || {});
