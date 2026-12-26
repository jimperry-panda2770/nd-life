// The ONE file to change for every update: raise "version" and add a note at the TOP of the list. "main" is the one line people see first.
self.APP = {
  id: 'nd-life',
  name: 'ND Life',
  version: '0.1.1',
  url: 'https://jimperry-panda2770.github.io/nd-life/',
  // The address of the App Feedback script. It can only add feedback, never show it.
  inbox: 'https://script.google.com/macros/s/AKfycbxWFeZYZ_jLXmRfDBljal0DpfrA0Yle0DkfC4VlBH9cVe7kCep90bylw1IdiAhgvQhCvg/exec',
  // The page that lists all the apps. The menu and About this app link to it.
  more: 'https://jimperry-panda2770.github.io/app-list/',
  invite: 'Try ND Life, a calm little street to live on at your own pace. It’s an early test version, and your ideas are welcome.',
  thanks: 'With thanks to Phaser Studio for Phaser, the free game framework (MIT License), the makers of the Fredoka, Figtree, Lexend and Atkinson Hyperlegible fonts (SIL Open Font License), and Microsoft for the read aloud icon from Fluent System Icons (MIT License). All the pictures and music were made for this game.',
  notes: [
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
