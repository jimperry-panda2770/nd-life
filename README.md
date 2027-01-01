# ND Life

A calm little street to live on, at your own pace. Walk around, sit by the pond, grow a garden, talk to people, or take wheat all the way to bread. Nothing is graded, timed or required, and help is there on every screen.

This is an early test version. It's on the [app list](https://jimperry-panda2770.github.io/app-list/) with a TESTING label.

## Install it

- **Android:** open https://jimperry-panda2770.github.io/nd-life/ in Chrome, tap the three dots, then **Add to Home screen** or **Install app**.
- **iPhone or iPad:** open it in Safari, tap Share, then **Add to Home Screen**.

## Privacy

The game, name, look and journal stay on each phone. There are no accounts, ads or tracking. Feedback is sent only when someone taps Send: stars, a comment, a picture of the screen if they tick it (private parts are covered), the app's version and a random number for that phone. Never put backup files or anyone's name in this repository.

## Updating it

Raise `version` and add a note at the top of the list in `version.js`, and upload it together with every changed file. Phones then offer the update, and nothing installs without a yes.

## Files

- `index.html`, `style.css`: the page and its looks
- `checks.js`: what testers should try in each version. Add a list for every new version
- `beta.js`: the tester checklist screen. It shows while `testing` is on in `version.js`
- `chats.js`: everything people say in conversation. Add a sentence to any line, after a `|`
- `chat.js`: the conversation screens, and how typed words are understood
- `days.js`: My days, and starting a new game
- `looks.js`: what people can look like, and the Your look screen
- `wardrobe.js`: clothes, shoes, jewelry, patterns and the player's own colors
- `senses.js`: music, calmer places, softening, My list and reminders
- `street.js`: street colors, the line at the market, and food for home
- `snags.js`: Reality check, the optional setbacks
- `friends.js`: friendship, invitations, things to do together and introductions
- `guides.js`: the family guide and second guide, their hours, and what they say
- `family.js`: chosen family, having people over, and gifts
- `bank.js`: the bank, paying with cash or a card, the ATM, the statement and the notice board
- `bike.js`: the bicycle, tricycle and hand cycle
- `budget.js`: jars, saving goals, talking a purchase over, and practice at spotting tricks
- `prices.js`: changing prices, costs, the player’s own price, and savings interest that moves
- `seats.js`: sitting down with a wheelchair or another aid, and the helper beside you, see-through or away
- `theme.js`: the saved colors and text size, put on before anything is drawn
- `screens.js`: System, Light and Dark, Feedback over any screen, and what the phone's Back button does
- `version.js`: the version number, What's new notes and the feedback address
- `game.js`: saving, jobs, help and every screen
- `world.js`: the street, drawn with Phaser
- `journal.js`: My Journal and its PIN
- `cafe.js`: the café, its menu and seats
- `home.js`: the rooms inside the player's home, and decorating
- `pins.js`: pins and their list
- `data.js`: people, places and everything they say
- `harvest.js`: the crops besides wheat, what's being planted, milling oats and corn, and selling them
- `cook.js`: kneading and carrying bread, and cooking cereal, salad and cornbread at home
- `animals.js`: the dog, deer, ducks and birds, animal food, and the food pantry shelf
- `photos.js`: My Photos, drawing a group, and a photo in a frame at home
- `party.js`: birthday parties and get-togethers, invitations to them, and presents
- `rooms.js`: the bathroom, hobby room, laundry room, porch and guest room, hand washing, and reminders for the player
- `furniture.js`: seats, tables, appliances and other pieces for each room, and things to do with them: shows, short books, toast, soup and pancakes
- `pride.js`: the Pride switch, a flag post for each building, what each flag means and who made it, and the history of Pride Month
- `games.js`: basketball, frisbee, soccer and pickleball, and the list of games
- `park.js`: the Play park: the slide, catch and kicking a ball, the restroom, and soft lights in both parks
- `center.js`: the Community center: its hall, the gym and a gentle stretch
- `sensory.js`: the Sensory Room
- `beach.js`: the beach, with shells, sand, a tide pool and a quiet hut
- `bake.js`: muffins, cookies, cupcakes and pie, baked at home and shared
- `meals.js`: breakfast, lunch and dinner, at home, at the café or as a picnic
- `outdoor.js`: leaves, mowing, snow, the garden and windows, and helping a neighbor
- `chores.js`: vacuuming, tidying, dusting and the rest, only for people who like them
- `callouts.js`: what people call out in a kitchen, such as “Moving sharp”
- `classes.js`: art and cooking classes at the center
- `folk2.js`: people who came to the street later
- `workers.js`: who does each job, swapping, and taking turns
- `sure.js`: asks before the player buys, sells or gives something big
- `art.js`: all the pictures, drawn in code
- `kit.js`, `kit.css`, `working.js`, `working.css`, `beta.js`, `back.js`, `back.css`, `vote.js`, `vote.css`, `snapshot.js`: the shared kit from PWA-Template, version 2.3.1. Never changed here
- `names.js`: the kit's names this game uses, its own icons, and its short messages
- `qr.svg`: the code people scan to open the game
- `sw.js`, `manifest.webmanifest`, `icon-` files: installing, updates and playing without a signal
- `phaser.min.js`: Phaser 4.3.0

## Credits

## Checks

GitHub checks every pull request: the code, the offline files, the shared kit, our standards, and the essentials in a real browser. To run them on a computer with Node 22 or newer:

- `npm ci`, once, and `npx playwright install chromium`
- `npm run checks` for the quick ones, and `npm test` for all of them

None of it is downloaded by people who play. `CLAUDE.md` has the rules for changes, and `CHANGELOG.md` the history for developers.

Made by Jim Perry and Claude, an AI made by Anthropic. Phaser by Phaser Studio, MIT License (`phaser-license.txt`). Fredoka, Figtree, Lexend and Atkinson Hyperlegible fonts, SIL Open Font License (`fonts-license.txt`). Read aloud icon from Fluent System Icons by Microsoft, MIT License.
