// The ONE file to change for every update: raise "version" and add a note at the TOP of the list. "main" is the one line people see first.
self.APP = {
  id: 'nd-life',
  name: 'ND Life',
  version: '0.10.9',
  // Still being tested: shows the tester checklist. Take this line out when Jim says the game is ready.
  testing: true,
  url: 'https://jimperry-panda2770.github.io/nd-life/',
  // The address of the App Feedback script. It can only add feedback, never show it.
  inbox: 'https://script.google.com/macros/s/AKfycbxWFeZYZ_jLXmRfDBljal0DpfrA0Yle0DkfC4VlBH9cVe7kCep90bylw1IdiAhgvQhCvg/exec',
  // The page that lists all the apps. The menu and About this app link to it.
  more: 'https://jimperry-panda2770.github.io/app-list/',
  invite: 'Try ND Life, a calm little street to live on at your own pace. It’s an early test version, and your ideas are welcome.',
  // A picture of the QR code, and the words beside the box for details in the feedback form
  qr: 'qr.svg',
  contextLabel: 'Include where I was in the game',
  // More pieces that read aloud reads as one
  readParts: '.askbox button,.goods .good,.cafe button,.choice,.map button,.tiles > div,.stm',
  thanks: 'With thanks to Phaser Studio for Phaser, the free game framework (MIT License), the makers of the Fredoka, Figtree, Lexend and Atkinson Hyperlegible fonts (SIL Open Font License), and Microsoft for the read aloud icon from Fluent System Icons (MIT License). All the pictures and music were made for this game. The flag histories were checked with the National Park Service, the Library of Congress, OutRight International, the GLBT Historical Society, and guides from the University of British Columbia and other universities. The Progress Pride flag was designed by Daniel Quasar, and the 2021 version by Valentino Vecchietti. Both are used under a Creative Commons license (CC BY-NC-SA 4.0).',
  notes: [
    { version: '0.10.9', date: 'January 1, 2027', main: 'A clearer walkthrough, and short messages you can close or hear read aloud.', items: [
      'Show me around has a new look. Back and Next stay in the same place, and the X closes it at any time.',
      'Tap a short message to close it, or tap its letter A to hear it. It works over an open screen, too.',
      'Short messages stay clear of the buttons and the joystick.',
      'Pictures you add to feedback show the theme colors and checkboxes the way you see them.',
      'Fixed: a name you typed could show in a feedback picture when a message with a name was on the screen.'
    ] },
    { version: '0.10.8', date: 'December 31, 2026', main: 'Bake muffins, cookies, cupcakes and apple pie at home.', items: [
      'In your kitchen, tap Cook something. Bake with flour and oats from the mill, and fruit from the small market.',
      'Choose the frosting and topping for your cupcakes, and the top for your pie.',
      'How and why explains each step, and how to stay safe with ovens, knives and raw dough.',
      'Share something you baked from a friend’s page, or take it to a meal or a picnic.'
    ] },
    { version: '0.10.7', date: 'December 31, 2026', main: 'Meals, a bigger café menu, a Help button at the top, and how and why for every chore.', items: [
      'Have breakfast, lunch or dinner at any time. Eat at home, at the café or as a picnic, alone or with up to four others.',
      'The café has pies, cakes, bagels, muffins, cookies and more. The menu opens one part at a time.',
      'The question mark at the top opens Help. The hand button, which brings your helper, is now called Assist.',
      'Every chore has How and why: what to do, why people do it, and what’s good to know in real life. It opens the first time, every time, or only when you ask.',
      'Check off chores as you finish them, and do any of them again. The checks clear each new day. You can hide the boxes.',
      'When you sort laundry, recycling or dishes, every bin has a name, a picture or a few words saying what goes in it.',
      'The picture you can add to feedback now shows the screen. It only covers your name and other things you typed.'
    ] },
    { version: '0.10.6', date: 'December 31, 2026', main: 'Basketball, frisbee, soccer and pickleball, and six more gifts.', items: [
      'Four new games at the Play park. Tap Play a game, or ask from a friend’s page. Catch and kicking a ball are there, too.',
      'There’s no score, no timer and no way to lose. Play with a friend, or on your own.',
      'Every game works from a wheelchair, and the basketball hoop can be low or high.',
      'Six more gifts: a seashell, seeds, an unscented candle, a framed picture, a puzzle and a soft toy. You can bring them to birthday parties, too.'
    ] },
    { version: '0.10.5', date: 'December 31, 2026', main: 'Outdoor chores, and helping a neighbor.', items: [
      'Clear the leaves, mow the lawn, clear the snow, water the garden and wash the windows. Look under Around the house, then Outside.',
      'The lawn mower and the leaf blower are electric and quiet. They’re silent to begin with, or you can choose a soft whir.',
      'Leaves and lawn clippings can go in the garden compost bin, or in paper lawn bags. You can also leave a pile for the hedgehogs, or jump in. With snow, you can build a snow person.',
      'Offer to help a neighbor from their own page. They can say not today, and nobody pays or keeps count.',
      'Everything works from a wheelchair. Nothing ever needs doing, and stopping partway counts.'
    ] },
    { version: '0.10.4', date: 'December 31, 2026', main: 'A beach at the end of the street.', items: [
      'Look for shells, build in the sand, dip your toes, watch the waves, have a picnic, or look in the tide pool. It’s all free.',
      'Lie on a towel under an umbrella, by yourself or next to a friend.',
      'A boardwalk goes all the way to the water, so you never have to touch the sand. There’s a free beach wheelchair, too.',
      'Sun reminders help you remember shade, a hat, long sleeves and sunscreen. You can turn them off.',
      'Waves and gulls have their own switches, and gulls start off.',
      'There’s a quiet, shady hut, an accessible restroom, and three ways to get the sand off.',
      'Ask a friend along, keep photos, and put the shells you like on a shelf at home.'
    ] },
    { version: '0.10.3', date: 'December 31, 2026', main: 'Chores at home, only for when you feel like it.', items: [
      'Vacuum, tidy up, dust, water the houseplants, take out the trash and sort the recycling. Tap Chores in any room, or Around the house on your front step.',
      'Use your finger or the buttons, or ask a helper or a friend to do some of it.',
      'Your home still never gets dirty. There’s no timer and no score, and stopping partway counts.',
      'The dishwasher has scraping, racks and soap. The laundry has sorting. You can skip those parts.',
      'Choose gloves or a long handle, soap with no scent, and a vacuum that’s silent or hums softly.'
    ] },
    { version: '0.10.2', date: 'December 31, 2026', main: 'Kitchen call-outs, a party room, and three new people.', items: [
      'Your character says “Moving sharp” whenever there’s a knife, at home, in class and when cutting a cake.',
      'People also call out Behind you, Hot, Hot behind, Corner, Oven open and Heavy. The answer is Heard. Tap Kitchen call-outs to see what each one means.',
      'The Community center has a free party room, with the Sensory Room next door as the quiet spot.',
      'Meet Amara, who sells flowers and signs. Meet Dez, who runs a tiny radio show. Meet Nell, who brings the mail.'
    ] },
    { version: '0.10.1', date: 'December 31, 2026', main: 'Art and cooking classes at the Community center.', items: [
      'Paint a picture, make a clay pot or make a paper collage with Ellis. Keep it for your home, or give it to a friend.',
      'Learn vegetable soup, pizza and fruit cups. You choose what goes in, and can swap or leave out anything.',
      'Go on your own, with a friend, or in a small class. Classes start when you do, and leaving keeps your place.',
      'Food from class goes in your kitchen cupboard. After one class, you can make it at home, too.',
      'Gloves or a tool are always there, and Less talking works in every class.'
    ] },
    { version: '0.10.0', date: 'December 31, 2026', main: 'A Community center, with a gym and a Sensory Room.', items: [
      'The Community center is at the end of the street, past the Play park, and on the Map. It’s free and always open.',
      'Meet Sol, who looks after it. Sol has chats, a story and a birthday, like everyone else.',
      'The gym has five things to try, alone or with a friend. All of them work from a wheelchair, and nothing is counted.',
      'The Sensory Room is yours to set: lights, sound, touch, movement, scent and air. It remembers how you like it.',
      'A gentle stretch for you, not your character. It’s optional, and you can do it sitting down.',
      'There’s an accessible restroom, photos in the hall and the gym, and a flag post.'
    ] },
    { version: '0.9.18', date: 'December 31, 2026', main: 'Workers can do any job, do several jobs, and take turns.', items: [
      'Odell, Wren, Roz and Teo can each do any job, and one person can do more than one.',
      'The work takes the same time and costs the same, whoever does it.',
      'Taking turns moves people on to the next job every day or every week. It’s off until you turn it on.',
      'See who does what for the next few turns, swap two people, or move everyone now.',
      'People stand where they’re working on the street.'
    ] },
    { version: '0.9.17', date: 'December 31, 2026', main: 'A Play park with a slide, ball games, a restroom and soft lights.', items: [
      'The street is longer. The Play park is at the end, past the bank, and on the Map.',
      'Go down the slide, alone or with a friend. A long, gentle ramp goes to the top.',
      'Play catch or kick a ball back and forth. There’s no score, and the ball always comes back.',
      'The park restroom is for anyone, with a wide door, grab bars and a sink to roll under.',
      'Pink, blue and yellow lights glow in both parks in the evening. They never blink, and you can turn them off.',
      'The 2021 Progress flag is here, with the intersex circle. That makes fourteen flags.'
    ] },
    { version: '0.9.16', date: 'December 31, 2026', main: 'Pride flags on every building, if you’d like them, and the story behind each flag.', items: [
      'In Street colors, one switch puts a flag post by every building. It stays on until you turn it off.',
      'There are thirteen flags now. Progress, intersex, agender, genderfluid and genderqueer are new, for clothes, bags and your home, too.',
      'Tap any flag to see what its colors mean, who made it and when.',
      'A flag’s name shows as you walk past. You can turn that off.',
      'Read the history of Pride Month beside the switch, or have it read aloud.',
      'Choose a flag for each building, or none. Flags that are the same no longer hang side by side.'
    ] },
    { version: '0.9.15', date: 'December 31, 2026', main: 'Furniture for every room, kitchen appliances, and a seat for everyone who visits.', items: [
      'Choose a sofa, a corner sofa, a small sofa with an armchair, or two recliners. Add a coffee table, lamp, bookshelf and TV.',
      'Your kitchen has a fridge, stove and sink, all free. You can buy other ones, and a dishwasher, kettle, toaster, microwave and mixer.',
      'See any piece in your room before you buy it. Everything can go back for a full refund.',
      'Put your feet up, watch a quiet show, read a short book, look in the fridge, or make toast, soup or pancakes.',
      'When people come over, there’s a seat for everyone, and a clear space for a wheelchair.',
      'There are a few pieces for the bedroom, hobby room, porch and guest room, too, such as a desk and a rocking chair.'
    ] },
    { version: '0.9.14', date: 'December 30, 2026', main: 'Five new rooms at home, and gentle reminders to look after yourself.', items: [
      'Your home has a bathroom, a hobby room, a laundry room, a porch and a guest room. They’re all free.',
      'The bathroom works for everyone, with a wide door, grab bars, a sink to roll under and a roll-in shower with a seat.',
      'Paint, do a puzzle, play music or drive a model train in the hobby room.',
      'Have a friend or two stay the night, with breakfast in the morning.',
      'Wash your hands after eating or the bathroom, and before cooking or work, if you’d like to. You can turn the button off.',
      'Reminders for you, in the Menu, can suggest water, a snack, a rest and more. They’re off until you choose some.'
    ] },
    { version: '0.9.13', date: 'December 30, 2026', main: 'Keep photos of good moments, and have birthday parties at home, in the park or at the café.', items: [
      'Tap Keep a photo when something nice is happening. Find them in My Journal, under My Photos.',
      'Add a few words to a photo, write about it, or hang it on your living room wall. A journal PIN covers them.',
      'Have a birthday party or a get-together any day. Choose who comes, the cake, and how quiet or lively it is.',
      'People in town may invite you to their birthdays, starting with Bea.',
      'Bring something small if you like, and open your own presents there or later at home.',
      'Backup can include your photos.'
    ] },
    { version: '0.9.12', date: 'December 30, 2026', main: 'Say hello to a dog, a deer, ducks and birds, and share food at the food pantry.', items: [
      'A dog visits the park, a deer stays by the farm, and ducks and birds live by the pond. Give them food that’s safe for them, only if you’d like to.',
      'Buy dog kibble, deer pellets and birdseed at the small market, under Food.',
      'The food pantry is a shelf across from the market. Leave any amount of crops, flour, bread or cooked food.',
      'The Map has a new part, Being kind, to find all of them.',
      'You can turn the animals off in Settings, under Light, movement and people.',
      'Burned bread now goes to Odell’s compost, because bread isn’t good for birds.',
      'Fixed: names on the Map were cut off at the largest text sizes.'
    ] },
    { version: '0.9.11', date: 'December 30, 2026', main: 'Knead the dough, carry your bread to market, and cook what you grow at home.', items: [
      'Baking has two new steps: knead the dough, and carry the bread to market. If you chose Fewer steps or One tap, it’s as short as before.',
      'In your kitchen, tap Cook something. Make cereal from rolled oats, salad from your vegetables, or cornbread from cornmeal.',
      'What you cook goes in your cupboard. When people come over for a meal, you can share it with them.',
      'The café has iced tea, hot apple cider, a mango smoothie and sparkling water.',
      'When you tap through a job, the pictures move smoothly. The Movement setting changes that.'
    ] },
    { version: '0.9.10', date: 'December 30, 2026', main: 'Grow oats, corn, lettuce, tomatoes and carrots, and be asked before big things happen.', items: [
      'At the farm, tap What I’m planting to choose from six crops. Wheat is still there. They all take the same time and sell for the same.',
      'The small mill can turn oats into rolled oats, and corn into cornmeal, with the same steps as flour.',
      'Teo at the small market buys all of it. Your Bag shows what you have.',
      'Before you buy, sell or give something big, the game asks first. Big things means more than 50 coins, or giving something away for good. In Settings, under Comfort and reminders, choose Never, Big things or Always.',
      'You can turn off Show people eating in Settings, under Light, movement and people.',
      'Searching Help only finds words you can see, and the small picture in Feedback is easier to tap.'
    ] },
    { version: '0.9.9', date: 'December 30, 2026', main: 'Swing next to a friend, eat together, and ask your helper to join you on the sofa.', items: [
      'On the swings, tap Ask someone to swing with me. They take the swing next to yours. They might say maybe later, and you can go back to swinging alone at any time.',
      'If you use a wheelchair, you keep the swing that suits you. Your friend takes the other one, or stays right beside you.',
      'People take bites and sips at the café, at your kitchen table and when you have people over. With movement set to still, it’s a picture and a few words.',
      'At the café, tap Have some more for another bite or sip. After you share bread, you can have a slice together.',
      'On the sofa, you can ask your helper to sit with you, or have the sofa to yourself. They never join unless you ask.'
    ] },
    { version: '0.9.8', date: 'December 30, 2026', main: 'You can add a picture of the screen to your feedback, with private things covered.', items: [
      'Feedback can include a small picture of the screen you were on. It’s only added if you tick the box, and you can tap it to see all of it first.',
      'Names, notes, coins, drawings of you and anything you typed are covered in the picture. There’s no picture of the street.',
      'Choices in Settings and other screens are separate buttons now, so they’re easier to tap.',
      'Read aloud uses only voices that are on your phone. If your phone has none, the button is hidden.',
      'Update messages say what changed, and wait until you’re done with the screen you’re on.'
    ] },
    { version: '0.9.7', date: 'December 30, 2026', main: 'Ramps at every door, a choice of how to sit, and your helper beside you, see-through or away.', items: [
      'Every building has a wide door and a ramp with railings, and smooth paths go to the swings, bench, picnic table, notice board and ATM.',
      'If you use a wheelchair, choose to move onto a seat or stay in your wheelchair. The game asks once, then remembers. You can switch whenever you’re sitting down.',
      'If you move, your wheelchair waits beside you. Canes, crutches and walkers do too.',
      'The park has a second swing, with a high back or a space for a wheelchair.',
      'My helper on the street, in Settings: Beside me, See-through or No helper. The Help button always stays, and one tap brings everyone back.'
    ] },
    { version: '0.9.6', date: 'December 30, 2026', main: 'Back returns to the Menu, and you can send more than one comment.', items: [
      'If you open a screen from the Menu or your Bag, the phone’s Back button takes you back there.',
      'After you send feedback, choose Send another or Done.',
      'Feedback can say which screen you were on, and the settings you use. You see it first, and you can untick it. It never includes a name or anything you typed.'
    ] },
    { version: '0.9.5', date: 'December 30, 2026', main: 'Dark colors, a Back button that behaves, and Feedback on every screen.', items: [
      'Choose System, Light or Dark in Settings, under Colors and text. System follows your phone, so your colors may look different today. Every color theme now has both.',
      'The phone’s Back button closes what’s open instead of leaving the game. On the street, it asks you to press again before you leave.',
      'If you’ve typed something, Back asks before you lose it.',
      'At the ATM, Back cancels the transaction and gives you your card.',
      'Tap the speech bubble at the top of any screen to send feedback. Your screen waits underneath, just as it was.'
    ] },
    { version: '0.9.4', date: 'December 30, 2026', main: 'Vote on what comes next.', items: [
      'Vote on ideas, in the Menu: give a thumbs up or a thumbs down to ideas for the game. You have only a few thumbs up, so pick the ones you want most.',
      'See what’s planned and what’s already here. The list can change every Sunday.',
      'Votes send your thumbs and a random number for your phone, so each phone counts once. No name or email.'
    ] },
    { version: '0.9.3', date: 'December 30, 2026', main: 'Changing prices, if you turn it on: costs, prices that rise and ease, and your own price for bread.', items: [
      'Changing prices has its own switch in Settings, under Work and pace. It’s off to start with, and with it off, nothing changes.',
      'Seeds, sacks and oven fuel cost a little. If you don’t have enough, someone shares theirs.',
      'Prices go up for a while, then come back down. The notice board explains each change the day before.',
      'Choose a low, usual or high price for your bread, and see what each one does.',
      'Savings interest moves too, between 1 and 4 coins for every 100.',
      'In Feedback, the five stars always stay on one row, at every text size.',
      'If web code is typed into a name or a note, it’s taken out, so it never shows on the screen.'
    ] },
    { version: '0.9.2', date: 'December 30, 2026', main: 'Make a budget, save up for a goal, and ride a bicycle around town.', items: [
      'My budget: four jars, for needs, fun, saving and giving. Pick a plan, or make your own.',
      'Saving goals: pick something, add coins when you like, and take them back out at any time.',
      'A bicycle, an adaptive tricycle or a hand cycle, in eight colors. They all make getting around faster.',
      'Talk it over: your guide can help you think about buying something. They never say no.',
      'Practice: spot the trick, with made-up messages that show what a scam looks like.'
    ] },
    { version: '0.9.1', date: 'December 29, 2026', main: 'Feedback has a new choice: Comment.', items: [
      'In Feedback, choose Comment to tell us what you like or don’t like, when it isn’t an idea, a problem or a question.'
    ] },
    { version: '0.9.0', date: 'December 29, 2026', main: 'Main Street has a small bank, if you’d like one: checking, savings, a card and an ATM.', items: [
      'The street is longer. Past the café there’s a small bank, an ATM and a notice board.',
      'Hollis looks after the bank, and explains things as many times as you ask.',
      'Open a checking and a savings account in three short steps. You don’t have to, and you can close them and get every coin back.',
      'The ATM shows every step: card, PIN, choose, and coins. As with most real ones, your card comes back before your cash, and Cancel transaction moves nothing.',
      'Pay with cash or your card in the shops, the café and at home. If there isn’t enough, you’re told before anything is paid.',
      'The bank gives you a pretend PIN, and the number pad lights up the next number if you get stuck.',
      'Learn the real words as you go: deposit, withdraw, transfer, balance and transaction, each with its plain meaning beside it.',
      'Savings earn 2 coins for every 100, each game week.',
      'My money, in your Bag, shows what you have, moves coins between accounts, and has a statement you can search.'
    ] },
    { version: '0.8.2', date: 'December 27, 2026', main: 'Chosen family: call close friends family, have people over, and give small gifts, if you’d like.', items: [
      'When someone is a close friend, you can call them family, with any word you like.',
      'Have one to four people over for a meal, a board game or a quiet evening. It ends when you say so.',
      'Your bedroom is a quiet room the whole time. Nobody asks where you went.',
      'Give a small gift, such as flowers, a book or a card you made. Everything is liked, and nothing is expected back.',
      'A family picture for your wall shows you with the people you chose.'
    ] },
    { version: '0.8.1', date: 'December 27, 2026', main: 'Your guides: add someone from your family and one more person to help you, if you’d like.', items: [
      'Add a family guide, such as a mom, grandpa, aunt or foster parent, or use your own word. Skip it if you’d rather.',
      'Add a second guide too, such as a friend, coach or support worker.',
      'Choose each guide’s name, look, way of talking, and when they’re around. Your first helper is always here.',
      'Each guide is best at something: first times, feelings, quiet company or getting started.',
      'When you tap the hand for help, you can choose who to ask.'
    ] },
    { version: '0.8.0', date: 'December 26, 2026', main: 'Friends: get to know people, do things together, and get invitations that wait for you.', items: [
      'Get to know nine people, at your own speed. Sitting quietly counts as much as talking, and friendship never goes back.',
      'Seven things to do together, such as sitting by the pond, painting with Ellis or doing a puzzle. None of them can go wrong.',
      'Invitations wait in Friends, in the menu, until you’re ready. Say yes, not today, or ask me less often.',
      'Someone you know may offer to introduce you to someone new, and stay while you meet.',
      'You can stay just neighbors with anyone, hide how well you know people, or turn invitations off. Your chats so far already count.'
    ] },
    { version: '0.7.4', date: 'December 26, 2026', main: 'Reality check, if you want it: now and then something goes wrong with your work, and you choose what to do.', items: [
      'Reality check is off unless you turn it on, in Settings under Work and pace. Choose a little, or more realistic.',
      'Wheat can get blight, flour can get weed seeds in it, and bread can burn. Each time, you have three ways to handle it.',
      'The market can have a slow day, or someone can ask for a big order that pays more.',
      'Checking first, or asking for help, makes trouble less likely.',
      'Nothing goes wrong while you’re away, the first time you do a job, or twice in a row. Turning it off puts everything right.'
    ] },
    { version: '0.7.3', date: 'December 26, 2026', main: 'Four tester requests: a more colorful street, bags, bigger café orders with more food, and a line at the market.', items: [
      'The street has pride flags on the trees and flowers by the path. Choose plain, some color or lots of color, and which flags, from your front step under Street colors.',
      'Bags to wear: a tote, shoulder bag, backpack or belt bag. Also a flag pin, lanyard, watch and hair clips. All are free in Your look.',
      'Order up to 6 things at once at the café, from 20 choices. You can add your own favorite foods and drinks to the menu.',
      'When you sell bread, customers wait in a line and step up one at a time. Nobody gets impatient, and Settings can change it to one customer.',
      'The small market sells food for your kitchen. Have some whenever you like. It never goes bad.'
    ] },
    { version: '0.7.2', date: 'December 26, 2026', main: 'More ways to make the game feel right: music, quiet places, softer light, a list and gentle reminders.', items: [
      'Choose from four kinds of music, and set town sounds on their own slider.',
      'Ask for it calmer in a shop, and that place remembers softer light or quieter sound. The small market has a quiet shopping time.',
      'Headphones and sunglasses now really soften sound and light while you wear them. You can turn that off in Settings.',
      'Have nobody outside, choose how the view follows you, or turn off effects like fireflies.',
      'My list, in the menu, is for anything you’d like to remember. Nothing on it is ever late.',
      'If you like, get a soft reminder about breaks, and see the steps of a job as a checklist.'
    ] },
    { version: '0.7.1', date: 'December 26, 2026', main: 'A full wardrobe: new clothes, shoes, jewelry, patterns and your own set of colors.', items: [
      'The small market has a Clothes shelf with formal, work, seasonal and traditional clothes. Anything can go back for a full refund.',
      'New and free in Your look: a polo, an open shirt, a tunic, jeans and leggings, and eight kinds of shoes.',
      'Jewelry is its own section, with earrings, necklaces, a bracelet and a nose ring.',
      'Add stripes, dots, plaid, flowers or stars to a top or dress.',
      'My colors keeps up to five colors of your own, for clothes, flags and things at home.'
    ] },
    { version: '0.7.0', date: 'December 26, 2026', main: 'Many more ways to look like you, with faces, any color you like, and saved looks.', items: [
      'Your look has new Face, Makeup and Support sections: eyes, eyebrows, noses, mouths, eye colors, lipstick and more.',
      'There are 16 skin tones, plus vitiligo, birthmarks, moles and scars, and 24 hairstyles with streaks or tips in a second color.',
      'Support has a walker, crutches, a leg brace, limb differences, prosthetics, an eye patch and a glucose sensor.',
      'Tap the color wheel to choose any color at all.',
      'Save up to 8 looks and change in one tap. Undo and Surprise me are there too.',
      'Look closer with Face, or turn around with Back.',
      'Tell people what to call you, and add your gender in your own words if you want to.'
    ] },
    { version: '0.6.2', date: 'December 26, 2026', main: 'My days keeps a short record of each day, and you can start a new game.', items: [
      'My days is in My Journal. It shows what you made, sold and earned each day, who you talked to, and when you took a break.',
      'Keep this day turns it into a journal entry. You can erase any day, or turn the record off.',
      'Start a new game is in Backup. Choose whether to keep your look, settings and journal.',
      'Changed your mind? Your old game can be put back.'
    ] },
    { version: '0.6.1', date: 'December 26, 2026', main: 'Work at your own pace: fewer steps, faster plants, and workers who follow your priorities.', items: [
      'Work and pace is new in Settings. Nothing changes until you choose something.',
      'Steps in a job can be all of them, fewer, or just one tap. You earn the same.',
      'Plants can take about a minute, about 10 minutes, or no time at all.',
      'Work priorities lets you pick a job to come first, and keep some wheat, flour or loaves back from being used or sold.',
      'People you hand jobs to can make the same size batches as you while you’re playing.',
      'With replanting on, your helper plants a farm plot again after it’s picked.',
      'Batch sizes is now inside Work and pace.'
    ] },
    { version: '0.6.0', date: 'December 26, 2026', main: 'Real conversations. Ask people about their lives, and tell them about yours.', items: [
      'Start a conversation with anyone. There are 26 topics, from sleep and family to trains and space, or type your own words.',
      'Everyone has a story of their own, with a new part each day. Tap What’s new with you?',
      'People may ask about you. You can always pass, or just sit together.',
      'They remember what you like to talk about, and what to leave out. You can see it, change it or erase it.',
      'Talk your own way: say it, point to a picture, show a card, or let your helper start.',
      'Tell your helper how today feels, and choose how they talk: warm, short and clear, or cheerful.',
      'Make more at a time. Batch sizes, in Settings, lets growing, milling, baking and selling each have a size up to 48, or ask you each time. The number of taps stays the same.',
      'Your stores hold twice as much: 48 wheat, 24 bags of flour and 48 loaves. If a harvest doesn’t all fit, the rest waits on its plot.',
      'At the farm, one button does the next step on every plot.'
    ] },
    { version: '0.5.0', date: 'December 26, 2026', main: 'A checklist for testers, with everything to try in each version.', items: [
      'Tester checklist is at the top of the menu. It lists what was added or changed in every version so far.',
      'Tap Looks good when something works. Tap Issue to say what went wrong, and it’s sent straight to us.',
      'After an update, What to test takes you to the newest list.'
    ] },
    { version: '0.4.0', date: 'December 26, 2026', main: 'A corner café, four new neighbors, and many more ways to look like you.', items: [
      'The corner café is open at the bottom of the street. Order by speaking, pointing, showing a card, or asking your helper, then pick a seat. The quiet corner is always quiet.',
      'My usual gets you the same order in one tap. If you’re short of coins, it’s on the house.',
      'Meet Marisol, Kofi, Bea and Ellis.',
      'Your look has more hair, tops, bottoms and colors, plus height, body and chest shapes, a cane, a wheelchair, a hearing aid, freckles and more.',
      'New in the shop: cat ears, a rain hat, a bow headband, a flag scarf and a chew necklace.',
      'When something takes a moment, a message stays up until it’s finished.'
    ] },
    { version: '0.3.0', date: 'December 26, 2026', main: 'Come inside. Your home has three rooms to use and decorate.', items: [
      'Tap your front step, then Go inside, to find a living room, a bedroom and a kitchen.',
      'Sit on the sofa, make a warm drink, turn on the radio, look in the mirror, or lie down for a nap or the night.',
      'Decorate every room. Wall, floor and fabric colors are free. Rugs, pictures, plants, a fish tank and more cost coins once and work in any room.',
      'Changed your mind? Anything can go back for a full refund.',
      'Nothing at home gets dirty, breaks or needs paying for.'
    ] },
    { version: '0.2.0', date: 'December 26, 2026', main: 'Zoom, pins, a joystick, and days that move on when you choose.', items: [
      'Drop a pin with a note on anything you want to come back to. My pins lists them, and Go here takes you to one.',
      'Zoom in and out with the new buttons, or by pinching. All the way out shows the whole street, and tapping anywhere takes you straight there.',
      'Drag a finger across the street to look around before you walk.',
      'The joystick has its own button now, under the zoom buttons. Near a place or person, a button appears to go in or talk.',
      'Longer walks are quicker.',
      'Press what someone says to hear only their words read aloud.',
      'The street now has morning, afternoon, evening and night, with their own light and sounds. Lamps and windows glow after dark.',
      'The day moves on only when you say so. Tap Your day in the menu, or on your front step.',
      'Take a nap, have a quiet evening, or go to bed and wake up to a new morning. Staying up is fine too.',
      'Prefer it another way? In Settings you can match your real clock, or keep it always daytime.',
      'People have new things to say at different times of day. The shop, the jobs and Help never close.'
    ] },
    { version: '0.1.1', date: 'December 26, 2026', main: 'Share the game with testers, and find our other apps.', items: [
      'Share this app is in the menu, with a link and a code to scan. It never shares your game or journal.',
      'More of our apps is in the menu too. It opens the list of all our apps.'
    ] },
    { version: '0.1.0', date: 'December 26, 2026', main: 'The first street is ready to explore.', items: [
      'Walk around one street with six places and six people.',
      'Take wheat all the way to bread: farm, mill, bakery and market. Do each job yourself, hand it over, or pause it.',
      'Grow flowers and vegetables just for fun in the garden by your front step.',
      'Ask for help on any screen, as much or as little as you like.',
      'Write in My Journal, with an optional PIN.',
      'Choose your look, colors, text size, sound, motion and how busy the street is.'
    ] }
  ]
};
