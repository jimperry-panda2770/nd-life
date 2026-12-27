// The words, people and places. No live AI: everything anyone says is written here.
const PLACES = {
  farm: { name: 'Farm plots', who: 'odell', spot: [300, 462], about: 'Six plots of wheat. Wheat stays ripe until you pick it.' },
  park: { name: 'Quiet park', who: 'june', spot: [640, 452], about: 'A pond, a bench and a swing. There’s nothing you have to do here.' },
  mill: { name: 'Small mill', who: 'wren', spot: [190, 832], about: 'Turns wheat into flour.' },
  home: { name: 'Your front step', who: 'helper', spot: [710, 836], about: 'Home. Go inside, garden, decorate, or just be here.' },
  bakery: { name: 'Bakery', who: 'roz', spot: [190, 1318], about: 'Turns flour into bread.' },
  market: { name: 'Small market', who: 'teo', spot: [710, 1318], about: 'Sell what you’ve made, or find something nice.' },
  cafe: { name: 'Corner café', who: 'marisol', spot: [190, 1788], about: 'Something warm, something sweet, or a quiet corner.' }
};
const PEOPLE = {
  odell: { name: 'Odell', job: 'Farmer', look: { skin: 'f', hair: 'short', hairColor: 'gray', shape: 'round', top: 'overalls', topColor: 'clay', legs: 'trousers', legColor: 'navy', beard: 'beard', hat: 'sunhat' } },
  wren: { name: 'Wren', job: 'Miller', look: { skin: 'b', hair: 'tousled', hairColor: 'teal', shape: 'slim', top: 'hoodie', topColor: 'plum', legs: 'trousers', legColor: 'slate', glasses: 'clear' } },
  roz: { name: 'Roz', job: 'Baker', look: { skin: 'c', hair: 'bun', hairColor: 'auburn', shape: 'round', top: 'tee', topColor: 'berry', legs: 'skirt', legColor: 'navy', apron: true } },
  teo: { name: 'Teo', job: 'Shopkeeper', look: { skin: 'd', hair: 'curls', hairColor: 'brown', shape: 'medium', top: 'shirt', topColor: 'teal', legs: 'trousers', legColor: 'black', neck: 'bow' } },
  june: { name: 'June', job: 'Neighbor', look: { skin: 'h', hair: 'locs', hairColor: 'black', shape: 'medium', top: 'dress', topColor: 'sun', legs: 'trousers', legColor: 'cream', phones: true } },
  marisol: { name: 'Marisol', job: 'Runs the café', look: { skin: 'd', hair: 'waves', hairColor: 'black', shape: 'medium', height: 'short', top: 'shirt', topColor: 'plum', legs: 'trousers', legColor: 'black', apron: true, freckles: true } },
  kofi: { name: 'Kofi', job: 'Musician. Talks with a tablet.', look: { skin: 'g', hair: 'locs', hairColor: 'brown', shape: 'broad', height: 'tall', top: 'jacket', topColor: 'wine', legs: 'wide', legColor: 'slate', beard: 'stubble' } },
  bea: { name: 'Bea', job: 'Retired bus driver', look: { skin: 'a', hair: 'pixie', hairColor: 'white', shape: 'round', top: 'cardigan', topColor: 'sky', legs: 'long', legColor: 'navy', glasses: 'clear', aid: 'chair', hear: true } },
  ellis: { name: 'Ellis', job: 'Paints things', look: { skin: 'c', hair: 'mohawk', hairColor: 'pink', shape: 'slim', top: 'vest', topColor: 'mint', legs: 'shorts', legColor: 'cocoa', neck: 'chew', glasses: 'none' } }
};
const HELPER = { skin: 'e', hair: 'bun', hairColor: 'black', shape: 'medium', top: 'hoodie', topColor: 'sky', legs: 'trousers', legColor: 'slate' };
// {n} becomes ", Name" when the player has chosen a name, or nothing at all.
const TALK = {
  odell: ['Morning{n}. Or afternoon. The wheat doesn’t mind which.', 'That’s ripe wheat over there. It’ll wait as long as you like. Mine has waited all week.', 'I dig one row, then I look at the sky for a bit. That’s the whole method.', 'My back says sit down, so I sit down. Good advice, usually.', 'I grew one enormous carrot once. Told nobody. Now I’ve told you.', 'If you want company digging, say so. If you want quiet, I’m good at that too.', 'Some days I plant six plots. Some days I plant one. Both are farming.'],
  wren: ['Hi{n}. The mill hums at one steady note. I find it restful.', 'I like doing the same thing in the same order. Fill, turn, bag. Fill, turn, bag.', 'I’m not always one for eye contact, but I am listening.', 'If I go quiet it’s only because I’m thinking about gears.', 'You can lean on the wall and watch the sails. People do.', 'I wrote the steps on a card when I started. I still use the card.', 'I took this morning slowly. It was a good morning.'],
  roz: ['Hello{n}! Smell that? That’s the first loaf talking.', 'I burned a whole tray in my first week. Then I had toast. Then I tried again.', 'Dough needs a rest before it can do anything clever. So do I.', 'If the oven noise is too much, tell me. I’ll never ask why.', 'I always save the wonky loaf for myself. It tastes the same, and it’s mine.', 'I can do this with my eyes shut, and I still like company while I do it.', 'You don’t have to buy anything to stand here in the warm.'],
  teo: ['Welcome in{n}. Look as long as you like. Looking is free.', 'I can turn the music down or soften the lights. You only have to say.', 'You can point at things if words are far away today. Pointing works perfectly well.', 'Bring me wheat, flour or bread. I’m pleased with any of them.', 'I count the coins twice. Everybody should get to count twice.', 'If you change your mind about something, that’s just shopping.', 'It’s quietest right after lunch, if quiet is what you’re after.'],
  june: ['Hey{n}. I wear these headphones even with nothing playing. They’re cozy.', 'I came out for some air and stayed for the ducks. There are no ducks yet. I’m hopeful.', 'Want to know my big plan for today? Bench.', 'If you’d rather not chat, a wave counts. So does no wave.', 'I like the pond best when it’s doing nothing at all.', 'I got through a long week. I’m calling that a win.', 'I swing until my thoughts settle down. Then I swing a bit more.'],
  marisol: ['Hello{n}. Point, say it, or show me a card. I speak all three.', 'I’ll remember your usual if you like having a usual.', 'You can sit without buying anything. Chairs are for sitting.', 'The quiet corner is always the quiet corner. That’s a promise.', 'I burned the first muffins. The second muffins are excellent.', 'Some people talk to me every day. Some people nod. I like both.'],
  kofi: ['(tap, tap) “Good day{n}. I am working on a song about rain.”', '(tap, tap) “I talk with this tablet. It takes a moment. Thank you for waiting.”', '(tap, tap) “You don’t have to fill the silence. Silence is one of the good notes.”', '(tap, tap) “I saved a phrase for you. It says: nice to see you.”', '(tap, tap) “Loud rooms are hard. Loud songs are fine. Bodies are funny.”', '(tap, tap) “Play it badly first. That’s allowed.”'],
  bea: ['Thirty-one years driving the number 9. Now other people can go places.', 'My chair’s name is Thunder. Don’t tell Thunder it’s a slow day.', 'If I miss what you say, it’s the hearing aid, not you. Try me again.', 'I like a list. Tea, crossword, nap. Ticked them all yesterday.', 'You’re doing fine, love. Whatever it is.', 'I’m never in a rush now. Lovely, isn’t it?'],
  ellis: ['I’m painting that tree. It keeps moving. Rude.', 'This necklace is for chewing when my brain’s busy. It works a treat.', 'I threw out four drawings today. The fifth one’s a duck. I like the duck.', 'I can’t do phone calls. I can do murals.', 'What color is today? Mine’s sort of a loud orange.', 'You can watch. I don’t mind watching. I mind advice.'],
  helper: ['I’m here{n}. No rush at all.', 'We can do something, or we can do nothing. I’m happy with either.', 'You can ask me the same thing as many times as you like.', 'Knowing how to do a thing doesn’t mean you have to do it alone.', 'If today is a small day, we’ll have a small day.', 'I’ll only step in when you ask me to.', 'You did something just now. You came outside. That counts.']
};
// Used only when the player has picked pronouns.
const ABOUT_YOU = { 'she/her': 'I was telling Wren about you. I said {name} is new on the street, and she has kind eyes.', 'he/him': 'I was telling Wren about you. I said {name} is new on the street, and he has kind eyes.', 'they/them': 'I was telling Wren about you. I said {name} is new on the street, and they have kind eyes.' };

// Extra things people say at certain times of day.
const TALK_AT = {
  morning: { odell: ['Quiet out this morning. My favorite kind of loud.'], wren: ['I start with tea. Then the mill. Then more tea.'], roz: ['First tray’s out. You’ve got good timing.'], teo: ['I put the sign out. That’s the hard part done.'], june: ['Morning sun on the pond. I’m not in charge of it, I just like it.'], marisol: ['First pot’s on. Quietest hour of the day, this.'], kofi: ['(tap, tap) “Mornings are for listening. I’ll play later.”'], bea: ['Up with the birds. The birds started it.'], ellis: ['The light’s all sideways in the morning. Best kind.'], helper: ['Good morning{n}. We can start slowly, or not start yet.'] },
  evening: { odell: ['Look at that sky. I’ve stopped working just to look at it.'], wren: ['Evenings are softer. Fewer edges.'], roz: ['I’m done rushing for today. I wasn’t rushing, but I’m done.'], teo: ['The shop’s still open. It’s just cozier now.'], june: ['The lamps came on. That’s my sign to do even less.'], marisol: ['I turn the lights down about now. Much nicer.'], kofi: ['(tap, tap) “Evening is a slow song. I like slow songs.”'], bea: ['Telly or stars tonight? Stars, I think.'], ellis: ['Everything’s gone pink. I’m going to need more pink.'], helper: ['It’s evening{n}. A bit more, or wind down? Either’s fine.'] },
  night: { odell: ['Couldn’t sleep, so I’m counting plots. Six. Always six.'], wren: ['Night owls are welcome here. So are early birds.'], roz: ['Bread likes the night shift. So do I, some nights.'], teo: ['We don’t really close. Come by whenever suits you.'], june: ['The fireflies are out. You don’t have to be sleepy to sit here.'], marisol: ['Still open. Someone always needs a cocoa at this hour.'], kofi: ['(tap, tap) “I play very quietly at night. The moon doesn’t mind.”'], bea: ['I drove the night bus for years. This is my time, this is.'], ellis: ['Can’t paint in the dark. Trying anyway.'], helper: ['Bedtime is whenever you say it is{n}.'] }
};
const PARTS_OF_DAY = ['morning', 'afternoon', 'evening', 'night'];
const DAYWORDS = { morning: 'It’s morning. The street is waking up.', afternoon: 'It’s afternoon. Plenty of light left.', evening: 'It’s evening. The lamps are on.', night: 'It’s night. Everything is quiet, and everything is still open.' };
const JOBS = {
  farm: { name: 'Farm', who: 'odell', makes: 'wheat', verb: 'Grow wheat' },
  mill: { name: 'Mill', who: 'wren', uses: 'wheat', makes: 'flour', verb: 'Make flour', steps: [
    { t: 'Fill the mill', say: 'Tap to pour in each bundle of wheat.', tap: 4, word: 'Pour', once: 'Tap once to pour in the wheat.' }, { t: 'Turn the stone', say: 'Hold to turn it, or tap a few times.', hold: 1, word: 'Turn', once: 'Tap once to turn the stone.' }, { t: 'Bag the flour', say: 'Tap to fill two bags.', tap: 2, word: 'Fill a bag', once: 'Tap once to fill the bags.', many: ['Tap to fill the bags.', 'Fill the bags'] }] },
  bakery: { name: 'Bakery', who: 'roz', uses: 'flour', makes: 'loaf', verb: 'Bake bread', steps: [
    { t: 'Mix the dough', say: 'Hold to stir, or tap a few times.', hold: 1, word: 'Stir', once: 'Tap once to stir it.' }, { t: 'Shape the loaves', say: 'Tap to shape each loaf.', tap: 4, word: 'Shape', once: 'Tap once to shape the loaves.', many: ['Tap to shape the loaves.', 'Shape'] }, { t: 'Bake', say: 'Hold to watch them turn golden, or tap a few times. They can’t burn.', hold: 1, word: 'Bake', once: 'Tap once to bake them. They can’t burn.' }, { t: 'Let them cool', say: 'Tap to move each loaf to the rack.', tap: 4, word: 'Move a loaf', once: 'Tap once to move the loaves to the rack.', many: ['Tap to move the loaves to the rack.', 'Move the loaves'] }] },
  market: { name: 'Market', who: 'teo', uses: 'loaf', makes: 'coins', verb: 'Sell bread', steps: [
    { t: 'Stock the shelf', say: 'Tap to put out each loaf.', tap: 4, word: 'Put out a loaf', once: 'Tap once to put out the loaves.', many: ['Tap to put out the loaves.', 'Put out loaves'] }, { t: 'Greet the customer', say: 'Pick any way you like. They’re all good.', pick: ['Say hello', 'Smile and wave', 'Nod and get started'] }, { t: 'Pack the bag', say: 'Tap to pack each loaf.', tap: 4, word: 'Pack a loaf', once: 'Tap once to pack the loaves.', many: ['Tap to pack the loaves.', 'Pack loaves'] }] }
};
const GOODS = { wheat: { one: 'wheat', many: 'wheat', per: 4, coins: 8 }, flour: { one: 'bag of flour', many: 'bags of flour', per: 2, coins: 10 }, loaf: { one: 'loaf', many: 'loaves', per: 4, coins: 20 } };
// Work and pace, in Settings. The first choice of each is how the game works until the player changes it.
const PACE = {
  first: { all: 'Everything equally', farm: 'Growing', mill: 'Milling', bakery: 'Baking', market: 'Selling' },
  steps: { all: 'All the steps', few: 'Fewer steps', one: 'One tap' },
  grow: { min: 'About a minute', now: 'Right away', slow: 'About 10 minutes' },
  emp: { small: 'Small batches', same: 'Same size as mine' },
  replant: { off: 'Off', on: 'On' }
};
const KEEP = { wheat: [0, 1, 2, 3, 6], flour: [0, 2, 4, 6, 12], loaf: [0, 1, 2, 3, 6] }; // small batches: 4, 8, 12 or 24 of each
const freshPace = () => ({ first: 'all', steps: 'all', grow: 'min', emp: 'small', replant: 'off', keep: { wheat: 0, flour: 0, loaf: 0 } });
function cleanPace(o) { const f = freshPace(); if (!o || typeof o !== 'object') return f; for (const k in PACE) if (typeof o[k] === 'string' && Object.hasOwn(PACE[k], o[k])) f[k] = o[k]; for (const g in KEEP) if (KEEP[g].includes(o.keep?.[g])) f.keep[g] = o.keep[g]; return f; }
const GROWS = { min: 60e3, now: 0, slow: 600e3 }, growMs = () => GROWS[st.set.pace.grow];
const growSoon = () => ({ min: 'in about a minute', now: 'right now', slow: 'in about 10 minutes' }[st.set.pace.grow]);
const CAP = 12, BATCH = [1, 2, 3, 4, 6, 12], sizesFor = k => k === 'farm' ? BATCH : [0, ...BATCH], WAGE = 2, AWAY = 30 * 60e3, AWAY_MAX = 16, LIVE = 2 * 60e3;

const FEELS = ['Something I learned', 'Something I can do myself', 'Something I practiced', 'Something I did with help', 'A milestone', 'A proud moment', 'An everyday win'];

// What each screen is for, shown when someone asks for help there.
const HINTS = {
  street: 'Tap to walk, or use the joystick button at the right. Drag to look around. Zoom out to see more.',
  Bag: 'Your bag shows your coins, what you’ve made, and things to wear. Nothing in it can spoil.',
  Map: 'Tap any place to go straight there. It costs nothing. You can also find people here.',
  'My Journal': 'Write anything you like, or nothing. Tap New entry to start. Only you can see it.',
  'Who does each job': 'For each job, choose yourself, a helper from the street, or nobody. You can change it any time.',
  'Your garden': 'Tap an empty bed and pick something to grow. Nothing here is for selling, and nothing dies.',
  'Farm plots': 'Tap a plot. Each tap does the next thing it needs: dig, plant, water, then pick when it’s ripe.',
  'Your day': 'Choose what comes next, or change nothing. There’s no right time to sleep.',
  'My pins': 'Drop a pin with a few words, then come back to it any time. Go here walks you to it.',
  'Corner café': 'Order something, sit in the quiet corner, or just look around. You never have to buy anything.',
  'Living room': 'Tap the sofa, bookshelf, radio or window, or use the buttons. The names at the top change rooms.',
  Bedroom: 'Tap the bed, mirror or window, or use the buttons. The names at the top change rooms.',
  Kitchen: 'Tap the kettle for a warm drink, or sit at the table. The names at the top change rooms.',
  'Tester checklist': 'Try one thing at a time. Tap Looks good if it works, or Issue to tell us what went wrong.',
  'What people remember': 'Tap a topic to say you like it, or to leave it out. Nobody minds what you choose.',
  'How is today?': 'Tap whichever is closest. There’s no wrong one.',
  'Work priorities': 'This is for people you’ve handed jobs to. It’s fine to leave it all as it is.',
  'Batch sizes': 'Bigger batches take the same number of taps. Pick any size, or be asked each time.',
  'My days': 'Tap a day to see it. You can keep it in your journal, or erase it.',
  'Start a new game': 'Choose what to keep. Your old game can be put back from Backup.',
  Menu: 'Settings, saving a copy, feedback and how the game works are all here.',
  Settings: 'Change anything and see it right away. Nothing here can break the game.',
  'Your look': 'Tap anything to try it. It’s saved as you go, and you can change it whenever you like.'
};
const HOW = [
  ['Getting around', ['Tap the ground to walk. Tap a place to go in, or a person to talk to them.', 'Drag a finger across the street to look around first. Walking brings the view back to you.', 'Use the plus and minus buttons, or pinch, to zoom. Zoom all the way out to see the whole street, then tap anywhere to go straight there.', 'Prefer a joystick? Tap the joystick button under the zoom buttons. When you’re near a place or person, a button appears to go in or talk. Settings can move the joystick to the other side.', 'The Map button takes you straight to any place, for free. Arrow keys work too.']],
  ['My pins', ['Drop a pin to remember a job, a place, or something you’d like to come back to. Tap the pin button on the street, or press and hold any spot.', 'My pins lists them all. Tap Go here to walk straight to one, Done when you’ve finished with it, or Edit to change the words, color or place.', 'Pins never nag, run out or disappear by themselves. They’re saved with your game, so they’re in your backups too.']],
  ['Asking for help', ['The hand button is on every screen. You never have to give a reason.', 'Choose company, a hint, a demonstration, one part done for you, or the whole thing. You get the same result however much help you use.', 'Your helper’s name, look, way of talking and how often they offer are in Settings.', 'Having a hard day? Tap the hand, then tell your helper how today feels. It isn’t saved anywhere.']],
  ['From wheat to bread', ['Farm: dig, plant, water and pick. You can do the next step on every plot with one button. One plot gives 4 wheat. It’s ripe after about a minute and then waits for you.', 'Mill: 4 wheat make 2 bags of flour.', 'Bakery: 2 bags of flour make 4 loaves.', 'Market: 4 loaves sell for 20 coins. You can also sell wheat for 8 coins or flour for 10.']],
  ['Batch sizes', ['Want to make more at a time? At the mill, bakery and market, choose how much each time you start. Prefer not to be asked? Open Settings, then Work and pace, then Batch sizes, and give each job its own size, up to 48.', 'A bigger batch takes the same number of taps. If there isn’t enough for a full batch, you use what you have.', 'Each store holds up to 48 wheat, 24 bags of flour or 48 loaves. If a big harvest doesn’t all fit, the rest waits on its plot.', 'People you hand a job to do small batches, unless you choose Same size as mine in Work and pace.']],
  ['Talking with people', ['Tap a person, then Talk about something. Pick a picture, search, or type anything you like. Surprise me picks for you.', 'What’s new with you? tells you a part of their story. There’s a new part each day, and it waits for you.', 'They may ask you something. You can always say I’d rather not say, or Can we just sit? In Settings, under Talking with people, you can stop the questions, and choose to talk, point, show a card, or have your helper start.', 'What people remember lists the topics you like and the ones to leave out. You can change it or erase it.', 'Everything they say was written ahead of time, so nobody can answer everything. What you type isn’t saved or sent.']],
  ['Work and pace', ['Open Settings, then Work and pace, to choose how much work a job takes. You earn the same either way.', 'Steps in a job can be all of them, fewer, or one tap. Plants can take about a minute, about 10 minutes, or no time at all.', 'Work priorities is about the people you hand jobs to. Whoever does the job that comes first finishes one extra batch each turn. Keep some back stops them using or selling the last of something. You can still use it yourself.', 'Workers can make the same size batches as you. With replanting on, your helper plants a plot again after it’s picked.', 'While you’re away, everyone does one small batch at a time, so nothing piles up.']],
  ['Handing a job over', ['Once you’ve done a job one time, with or without help, you can hand it over. Open the Menu, then Who does each job.', 'Each job someone else does takes 2 coins out of that batch when it sells. They’re paid only from sales, so your savings never go down.', 'While you play, they finish about one batch every 2 minutes.']],
  ['When you’re away', ['Nothing spoils, dies or disappears, however long you’re gone.', 'Jobs you’ve handed over carry on: about one batch every 30 minutes, for up to 8 hours.', 'They stop sooner if a store is full, or if the next job is yours or paused.']],
  ['Morning, night and naps', ['The day moves on only when you say so. Open the Menu and tap Your day, or do it from your front step.', 'Take a nap to move to the next part of the day, or just rest and stay where you are. Go to bed at any time and wake up to a new morning.', 'Nobody gets tired and staying up is fine. The shop, the jobs and Help are always open.', 'In Settings, under Light, movement and people, you can match your real clock instead, or keep it always daytime.', 'Plants and jobs keep their usual pace. Sleeping doesn’t hurry them.']],
  ['The café', ['The corner café is at the bottom of the street. Choose something, order in the way that suits you, and pick a seat. The quiet corner is always quiet.', 'Things cost a few coins. If you’re short, it’s on the house.', 'After your first order, My usual gets you the same thing in one tap.']],
  ['Your home', ['Tap your front step, then Go inside. There’s a living room, a bedroom and a kitchen. Tap things in the picture, or use the buttons below it.', 'Nothing gets dirty, breaks or needs paying for.', 'To decorate, choose a room and tap Decorate this room. Colors are free. Furnishings cost coins once, work in every room, and can go back for a full refund.']],
  ['Your garden', ['The beds by your front step are just for enjoyment. Grow flowers or vegetables, and leave them or pick them whenever you like.']],
  ['My days', ['Open My Journal, then My days, for a short record of each day you played: what you made and sold, who you talked to, and when you took a break. There are no scores or streaks, and nothing is said about days away.', 'Keep this day puts it in your journal, where you can change it. You can erase any day, or turn the record off.', 'If your journal has a PIN, it covers your days too.']],
  ['Starting a new game', ['Open the Menu, then Backup, then Start a new game. You can save a backup first, and choose whether to keep your look, settings and journal.', 'If you change your mind, Backup can put your old game back. To remove everything for good, use Erase things.', 'Your game stays when the app updates, and it will stay when testing is over.']],
  ['My Journal', ['Write about anything. The game may suggest something, and you can ignore it.', 'A PIN locks and scrambles your journal. If you forget it, nobody can get the entries back, so choose one you’ll remember.']],
  ['Hearing things read aloud', ['Press what someone says to hear only their words. Press again to stop.', 'The letter A with sound waves at the top reads the whole screen. Reading speed is in Settings, under Sound.']],
  ['Making it comfortable', ['Settings has text sizes, fonts, high contrast, softer lighting, calmer motion, a quieter street, and separate sliders for music and nature sounds.', 'You can also ask Teo at the market. You don’t have to say why.']],
  ['Saving', ['The game saves by itself after every step, on this phone only.', 'Clearing your browser’s data erases it, so save a copy now and then: Menu, then Backup.']],
  ['Testing the game', ['ND Life is still being tested. Open the Menu, then Tester checklist, to see what’s new or changed in each version.', 'Try something, then tap Looks good. If it isn’t right, tap Issue and say what happened. Only issues are sent. Your marks stay on this phone.']],
  ['Privacy', ['Your game, name, look, pins, days and journal stay on this phone. There are no accounts, ads or tracking.', 'Only feedback and test issues are ever sent, and only when you tap Send: your stars, your comment, the test you were trying, the app’s version, and a random number for this phone so a new rating replaces your old one. No name or email.', 'Other apps from the same web address share this browser’s storage. Set a journal PIN if you want your entries scrambled.', 'To erase your name and look, your journal, or everything, go to Menu, then Backup.']]
];
const TOUR = [
  ['You live here now', 'This is a small street with seven places. There’s no score, no clock and no wrong way to spend the day.', () => person(st.look, { happy: 1 })],
  ['Walk by tapping', 'Tap the ground to walk there, or turn on the joystick at the right. Drag to look around. Zoom all the way out, or open the Map, to go anywhere right away.', () => BUILD.home(OUT.meadow)],
  ['Help is always there', 'Tap the hand on any screen. Ask for company, a hint, a demonstration, or for someone to do it. It never costs anything.', () => person(st.helper.look, { happy: 1 })],
  ['Make bread, if you like', 'Grow wheat, mill it, bake it and sell it. Or skip all of that and sit by the pond.', () => svg(120, 90, loaf(60, 55, 1, 1.6))],
  ['Everything waits for you', 'Take a break whenever you want. Nothing spoils and nobody minds. The day moves on only when you say so, and the game saves itself.', () => bed('ripe', 'sunflower')]
];
const THEMES = { meadow: 'Meadow', seaside: 'Seaside', blossom: 'Blossom', evening: 'Evening', fantastic: 'Fantastic' };
const base = { grass: '#a9cf8d', grass2: '#b7d99b', blade: '#8dbb70', bloom: ['#f3a7bd', '#ffffff', '#f6cf57'], path: '#ecdcb8', edge: '#d6c294', stone: '#dfcca2', water: '#8fcfdd', soil: '#9a7150', soil2: '#b98a5c', tree: ['#6aa85c', '#5d9f63', '#86c06d', '#7cb876'], fruit: '#e0705f', roof: ['#a85a42', '#5f8f9c', '#c8604a', '#4f8f7c', '#7d6aa8'] };
const OUT = {
  meadow: base,
  seaside: { ...base, grass: '#b9d8a4', grass2: '#e6dcae', blade: '#9cc087', path: '#f4e9cf', edge: '#dccba0', stone: '#e6d7b4', water: '#6fc3e0', bloom: ['#ffffff', '#8fb8ea', '#f6cf57'], tree: ['#5ca88e', '#4f9d8d', '#7cc3a6', '#70b8a3'], roof: ['#4c86a8', '#3f7fa8', '#d9795a', '#3a8f93', '#5a7fc0'] },
  blossom: { ...base, grass: '#bcd9a2', grass2: '#cfe4b4', path: '#f5e4dc', edge: '#e0c2b8', stone: '#ecd3ca', tree: ['#e79ab0', '#e08fab', '#f5b9c9', '#f0aec1'], bloom: ['#e87f9f', '#ffffff', '#c9a4e0'], roof: ['#b56a7c', '#a3759e', '#cf6a78', '#6f9c8a', '#a86a96'] },
  evening: { ...base, grass: '#5f8a78', grass2: '#6b9682', blade: '#4f7868', path: '#b9ad9c', edge: '#978b80', stone: '#a99d8e', water: '#4f86a8', soil: '#6d5045', soil2: '#8a6858', tree: ['#3f7468', '#386a63', '#528877', '#4a7f72'], bloom: ['#d99ab8', '#e8e6f2', '#e8c66a'], roof: ['#7a4a4c', '#4a6880', '#94504c', '#41706c', '#5f5488'] },
  fantastic: { ...base, grass: '#a6dcb0', grass2: '#c3ecc4', path: '#efdcf5', edge: '#cfa9dc', stone: '#e2c6ec', water: '#74d7ee', tree: ['#8258b5', '#d9629a', '#a37fd0', '#f08fbb'], bloom: ['#ff7ab0', '#ffed6b', '#8f6adf'], fruit: '#ffed00', roof: ['#e0567a', '#4a86e0', '#e07a2c', '#2f9c6a', '#8258b5'] }
};
