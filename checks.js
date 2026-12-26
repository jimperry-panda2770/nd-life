// What testers should try in each version. Every version in version.js needs a list here.
// Each line: a short id that never changes, what to do, and what should happen. Words in <b> are names on the screen, exactly as shown.
APP.checks = {
  '0.5.0': [
    ['open', 'Open the <b>Menu</b> and tap <b>Tester checklist</b>.', 'Each version has its own list, with the newest first.'],
    ['mark', 'Tap <b>Looks good</b> on one item, then tap it again.', 'It’s marked, then unmarked. The number left to try changes.'],
    ['issue', 'Tap <b>Issue</b> on any item, write “just testing”, and send it.', 'You see “Sent”, and your words stay with that item.'],
    ['keep', 'Close the game completely, open it again, and come back to this list.', 'Your marks are still here.']
  ],
  '0.4.0': [
    ['go', 'Walk to the <b>Corner café</b> at the bottom of the street, or go there from the <b>Map</b>.', 'Marisol says hello.'],
    ['order', 'Tap <b>Order something</b> and choose anything. Try a different way to order each time: say it, point, show a card, or ask your helper.', 'Every way gets you the same thing. The price comes off your coins.'],
    ['seat', 'Try all three seats.', 'Each one has its own picture, with what you ordered beside you.'],
    ['usual', 'Tap <b>Make this my usual</b>. Go back to the café and tap <b>My usual</b>.', 'You get the same order and seat in one tap.'],
    ['free', 'Order something when you have too few coins.', 'It’s on the house, and your coins never go below zero.'],
    ['people', 'Talk to Marisol, Kofi, Bea and Ellis. They’re on the <b>Map</b>, under <b>Find someone</b>.', 'Each has their own things to say. Kofi talks with a tablet.'],
    ['hair', 'Open <b>Your look</b>. Try the new hair, tops, bottoms and colors.', 'The picture changes right away.'],
    ['body', 'In <b>Your look</b>, open <b>Body</b>. Try the height, chest, and getting around choices.', 'Clothes still fit properly on every one.'],
    ['chair', 'Choose <b>Wheelchair</b> or <b>Cane</b>, tap <b>Done</b>, and move around the street.', 'Your person on the street matches your look, and can go everywhere.'],
    ['extras', 'In <b>Your look</b>, open <b>Extras</b>. Turn on <b>Hearing aid</b> and <b>Freckles</b>, then turn them off.', 'Both can be changed back.'],
    ['wear', 'At the small market, tap <b>Look around the shop</b>, then <b>To wear</b>. Buy one new item and return it.', 'You wear it right away. Returning it gives all your coins back.'],
    ['busy', 'Change the colors in <b>Settings</b>, or send <b>Feedback</b>.', 'A message stays up until it’s finished, then a last message says it’s done.']
  ],
  '0.3.0': [
    ['in', 'Tap your front step, then <b>Go inside</b>. Visit all three rooms.', 'You see a living room, a bedroom and a kitchen.'],
    ['tap', 'Tap things in the room pictures: the sofa, radio, mirror, bed and kettle.', 'Each one does what you’d expect.'],
    ['sit', 'Tap <b>Sit on the sofa</b>, then <b>I’m ready to get up</b>.', 'You’re back in the living room.'],
    ['drink', 'In the kitchen, tap <b>Make a warm drink</b> and pick one.', 'You sit at the table with it.'],
    ['paint', 'Tap <b>Decorate this room</b> and change the wall, floor and fabric colors.', 'Colors are free, and the room changes right away.'],
    ['buy', 'Buy something for a room, then use it in a different room too.', 'You pay only once.'],
    ['back', 'Return something you bought.', 'All its coins come back, and it’s gone from every room.'],
    ['nap', 'In the bedroom, tap <b>Lie down: nap or bedtime</b>. Try a nap, then a night.', 'You wake up in the bedroom.'],
    ['stay', 'Close the game, open it again, and go back inside.', 'Your rooms look just as you left them.']
  ],
  '0.2.0': [
    ['pin', 'Tap the pin button on the street, or press and hold a spot. Write a few words and tap <b>Drop the pin</b>.', 'The pin stands on the street.'],
    ['go', 'Walk somewhere else. Open <b>My pins</b> from the menu and tap <b>Go here</b>.', 'You walk to the pin, and your words appear.'],
    ['edit', 'In <b>My pins</b>, mark one <b>Done</b>. <b>Edit</b> another to change its words, color or place.', 'The list and the street both change.'],
    ['undo', 'Edit a pin, tap <b>Remove this pin</b>, then <b>Put it back</b>.', 'It comes back just as it was.'],
    ['zoom', 'Zoom in and out with the plus and minus buttons, and by pinching.', 'Four sizes, from close up to the whole street.'],
    ['jump', 'Zoom all the way out and tap a far part of the street.', 'You go straight there.'],
    ['drag', 'Drag a finger across the street.', 'The view moves, and your person stays put.'],
    ['joy', 'Turn on the joystick with its button at the right, and walk with it.', 'Near a place or person, a button appears to go in or talk.'],
    ['side', 'In <b>Settings</b>, under <b>Walking</b>, move the joystick to the other side.', 'It moves, and nothing covers it.'],
    ['say', 'Talk to someone, then press their words.', 'Only their words are read aloud. Pressing again stops it.'],
    ['day', 'Open <b>Your day</b> from the menu and move through the afternoon, evening and night.', 'The light changes each time, and lamps glow after dark.'],
    ['bed', 'Take a nap, then go to bed.', 'A nap moves to the next part of the day. Bed brings a new morning.'],
    ['clock', 'In <b>Settings</b>, under <b>Light, movement and people</b>, try <b>Match my real clock</b> and <b>Always daytime</b>.', 'The street follows your choice.'],
    ['words', 'Talk to the same person in the morning and again at night.', 'They have something different to say.']
  ],
  '0.1.1': [
    ['share', 'Open the menu and tap <b>Share this app</b>. Point another phone’s camera at the code.', 'The game opens on the other phone, without your saved game.'],
    ['link', 'On the same screen, tap <b>Send the link</b>.', 'You can send it in a message.'],
    ['apps', 'Open the menu and tap <b>More of our apps</b>.', 'The app list opens, with ND Life marked TESTING.']
  ],
  '0.1.0': [
    ['walk', 'Tap different spots on the street.', 'You walk there without getting stuck on anything.'],
    ['dig', 'At the farm plots, dig, plant, water, and pick when it’s ripe.', 'It takes about a minute to grow. You get 4 wheat.'],
    ['bread', 'Use your wheat at the mill, bake at the bakery, then sell at the small market.', 'You have more coins at the end.'],
    ['helpdo', 'During a job, tap the hand. Try <b>Show me</b>, <b>Do this part</b> and <b>Do it all</b>.', 'Each one does only what it says.'],
    ['pause', 'Tap <b>Pause</b> in the middle of a job, then get up.', 'You carry on right where you were.'],
    ['hand', 'Open <b>Who does each job</b> and hand over a job you’ve already done once.', 'It carries on without you.'],
    ['away', 'With a job handed over, close the game for more than 30 minutes.', 'When you come back, it tells you what got done.'],
    ['grow', 'Plant and water something in <b>Your garden</b>, by your front step.', 'It grows in about a minute, and never dies.'],
    ['rest', 'Sit on the bench and use the swing in the quiet park.', 'You can get up whenever you like.'],
    ['write', 'Write an entry in <b>My Journal</b>, then open it and change it.', 'Your changes are kept.'],
    ['lock', 'Set a journal PIN. Close the game, open it, and open the journal. Choose a PIN you’ll remember.', 'It asks for the PIN, and a wrong one doesn’t open it.'],
    ['look', 'Open <b>Your look</b>. Change your name, skin and hair.', 'It’s all saved as you go.'],
    ['colors', 'In <b>Settings</b>, try every color theme, each text size, and high contrast.', 'Everything is easy to read, and nothing is cut off.'],
    ['sound', 'Turn the sound on with the music note at the top. Try the sliders in <b>Settings</b>, under <b>Sound</b>.', 'Music, nature sounds and taps each change separately.'],
    ['read', 'Tap the letter A with sound waves on any screen.', 'The whole screen is read aloud. Tapping again stops it.'],
    ['search', 'Tap <b>How the game works</b> in the menu and search for a word, like “bread”.', 'Only matching topics are left.'],
    ['tour', 'Tap <b>Walkthrough</b> in the menu.', 'Five short screens, and you can skip at any time.'],
    ['backup', 'Tap <b>Backup</b>, then <b>Save a backup</b>. Then bring the same file back.', 'Your game is just as it was.'],
    ['offline', 'Turn on airplane mode and open the game.', 'It opens and plays as usual.'],
    ['install', 'Open the game from its icon on your Home Screen.', 'It fills the screen, like any other app.']
  ]
};
