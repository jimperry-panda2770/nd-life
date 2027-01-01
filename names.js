// Names from the shared kit that this game uses, and the few things it does in its own way.
// Loads right after kit.js. The kit's own files are the same in every app and are never changed here.
const { $, esc, store, newId, ACTIONS, icon, say, close, hush, sheet, speech, TEXTS } = Kit, kitOpen = Kit.open;
let open = Kit.open; // game.js adds the Get help button to it

// Pictures for buttons that only this game has
APP.icons = {
  sun: 'M12 7.500a4.500 4.500 0 1 0 0 9a4.500 4.500 0 1 0 0-9M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400',
  people: 'M8.500 5a3 3 0 1 0 0 6a3 3 0 1 0 0-6M3 20v-2a5.500 5.500 0 0 1 11 0v2M16 6a2.700 2.700 0 1 1 0 5.400M17 14a5 5 0 0 1 4 4.800V20',
  bowl: 'M3 11.500h18a9 9 0 0 1-18 0zM8 8.500q-1.500-2 0-4M12 8.500q-1.500-2 0-4M16 8.500q-1.500-2 0-4',
  cal: 'M4 6h16v14H4zM4 10.500h16M8.500 3.500v4M15.500 3.500v4',
  cloud: 'M7 18.500a4.500 4.500 0 0 1-.5-9a6 6 0 0 1 11.500 1.500a3.800 3.800 0 0 1-.5 7.500z',
  house: 'M3.500 11.500L12 4l8.500 7.500M6 9.500V20h12V9.500M10 20v-5.500h4V20',
  coin: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M12 8v8',
  ear: 'M7 10a5 5 0 0 1 10 0c0 3.500-3.500 4-3.500 7.500a3 3 0 0 1-6 .5M10 10a2 2 0 0 1 4 0c0 1.500-1.500 1.700-1.500 3',
  clock: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M12 7.500V12l3 2',
  brush: 'M20 4L10.500 13.500M9 12.500a3.300 3.300 0 0 1 3 3c0 3-3 5-8 4.500 1.500-1 1.500-2.500 1.700-4.200A3.300 3.300 0 0 1 9 12.500z',
  paw: 'M12 12c-2.500 0-5 2.500-5 5a2.500 2.500 0 0 0 3 2.500q2-.7 4 0a2.500 2.500 0 0 0 3-2.500c0-2.500-2.500-5-5-5zM5.500 9.500v1.500M9.500 5.500V7M14.500 5.500V7M18.500 9.500v1.500',
  dice: 'M5 5h14v14H5zM9 9v.1M15 9v.1M12 12v.1M9 15v.1M15 15v.1',
  bus: 'M5 5h14v12.500H5zM5 12h14M8 17.500V20M16 17.500V20M8.500 14.800v.1M15.500 14.800v.1',
  planet: 'M12 6.500a5.500 5.500 0 1 0 0 11a5.500 5.500 0 1 0 0-11M6.800 14c-3 1.700-4.500 3.300-4 4.200 1 1.600 6-.3 11-3.600s8.500-7 7.500-8.500c-.6-.9-2.600-.6-5.300.6',
  rain: 'M7 14a4 4 0 0 1-.4-8a5.500 5.500 0 0 1 10.600 1.300A3.400 3.400 0 0 1 17 14zM8 17l-1 3M12.500 17l-1 3M17 17l-1 3',
  screen: 'M3.500 5.500h17V17h-17zM8.500 20.500h7',
  spool: 'M7 4h10M7 20h10M8.500 4v16M15.500 4v16M8.500 9l7-2M8.500 13l7-2M8.500 17l7-2',
  box: 'M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9',
  smile: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M8.700 9.500v.6M15.300 9.500v.6M8 13.500q4 5 8 0z',
  cup: 'M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M8 3.500v2.500M12 3.500v2.500',
  pin: 'M12 21.500C8.500 16 5 13 5 9a7 7 0 0 1 14 0c0 4-3.500 7-7 12.500zM12 6.600a2.400 2.400 0 1 0 0 4.800a2.400 2.400 0 1 0 0-4.800',
  zin: 'M10.500 4a6.500 6.500 0 1 0 0 13a6.500 6.500 0 1 0 0-13M15.300 15.300L20.500 20.500M10.500 7.700v5.600M7.700 10.500h5.600',
  zout: 'M10.500 4a6.500 6.500 0 1 0 0 13a6.500 6.500 0 1 0 0-13M15.300 15.300L20.500 20.500M7.700 10.500h5.600',
  joy: 'M12 3.200a3.300 3.300 0 1 0 0 6.600a3.300 3.300 0 1 0 0-6.600M12 9.800V15M4.500 15h15v5.500h-15zM16 17.700h.1',
  moon: 'M20 14.200A8.300 8.300 0 1 1 9.800 4a6.600 6.600 0 0 0 10.200 10.200z',
  hand: 'M8 12.500V6a1.600 1.600 0 0 1 3.200 0v5V4.300a1.600 1.600 0 0 1 3.200 0V11V5.800a1.600 1.600 0 0 1 3.200 0V14.500c0 4-2.300 6.700-5.800 6.700c-2.700 0-4.200-1.300-5.500-3.600L4 13.700c-.7-1.300 1-2.500 2.100-1.400z',
  map: 'M3.500 6.500l5.500-2.500 6 2.500 5.500-2.500v13.500l-5.500 2.500-6-2.500-5.500 2.500zM9 4v13.500M15 6.500V20',
  bag: 'M5 8.500h14l1 12H4zM8.500 8.500V7a3.500 3.500 0 0 1 7 0v1.500',
  book: 'M5 4.500h12.500a1.500 1.500 0 0 1 1.500 1.500v14H6.500A1.500 1.500 0 0 1 5 18.500zM5 18a1.500 1.500 0 0 1 1.500-1.500H19M9 8.500h6',
  bars: 'M4 7h16M4 12h16M4 17h16',
  work: 'M4 8h16v11H4zM9 8V5.500h6V8M4 13h16',
  leaf: 'M5 19C4 9 10 4.500 20 4.500 20.500 15 15 20 7.500 17.500M5 20.500C7.500 15 11 12 15 9.500',
  pause: 'M8.500 5.500v13M15.500 5.500v13',
  shield: 'M12 3l7.500 2.800v5.700c0 4.700-3.100 8-7.500 9.500-4.400-1.500-7.500-4.800-7.500-9.500V5.800z',
  plus: 'M12 5v14M5 12h14',
  face: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M8.700 10v.6M15.300 10v.6M8.500 14.300q3.500 3 7 0'
};

// What happens when a screen is closed: onClose = () => { … }. Every new screen starts without one, just as in the kit.
let closer = null;
const kitClosed = Kit.whenClosed; Kit.whenClosed = then => { onClose = then; }; // the tester checklist uses it too
Object.defineProperty(self, 'onClose', { get: () => closer, set(then) { closer = then; kitClosed(then && (() => { closer = null; return then(); })); } });

// Short messages are the kit's own. Here they also lie above an open screen, where they can be tapped and read aloud:
// while one shows, its box moves into the window in front, because the browser ignores taps outside that window.
const toastBox = $('#ktoast'), toastHome = toastBox.parentElement;
APP.above = '#ksheet[open] .foot, #kfeed[open] .foot, #ask[open] .foot, #sure[open] .foot, body:not(:has(dialog[open])) :is(#nav, #stick, #near, #tip, #rest, #place)';
let waitWord = ''; // the message that stays until a job is finished
const frontBox = () => document.activeElement?.closest?.('dialog[open]:not(.working)') || [...document.querySelectorAll('dialog[open]:not(.working)')].pop() || toastHome;
const placeToast = () => {
  if ($('dialog.working[open]')) return; // that window covers everything until it closes
  if (waitWord && !toastBox.classList.contains('on')) toastBox.className = 'on busy';
  const on = toastBox.classList.contains('on'), to = on ? frontBox() : toastHome, held = toastBox.contains(document.activeElement);
  if (toastBox.parentElement !== to) { to.append(toastBox); if (held) $('h2[tabindex]', sheet.open ? sheet : document)?.focus({ preventScroll: true }); }
  try { const up = toastBox.matches(':popover-open'); if (on && !up) { toastBox.showPopover(); Kit.lift(toastBox); } else if (!on && up) toastBox.hidePopover(); } catch { /* older browser */ }
};
// With stay, the message turns until the job is finished and the next message comes.
const toast = (t, stay) => {
  if (Working.on) { Working.done(t); return; }
  waitWord = ''; $('.spin', toastBox)?.remove(); placeToast(); Kit.toast(t);
  if (stay) { waitWord = t; toastBox.insertAdjacentHTML('afterbegin', '<i class="spin" aria-hidden="true"></i>'); toastBox.className = 'on busy'; }
  placeToast();
};
const toastWords = () => (toastBox.classList.contains('on') ? $('p', toastBox).textContent : '');
const quietToast = () => { waitWord = ''; toastBox.className = ''; };
// The kit's own messages, such as Copied, do the same. So does one that is showing when a screen opens, changes or closes.
new MutationObserver(list => {
  if (waitWord && $('p', toastBox).textContent !== waitWord) { waitWord = ''; $('.spin', toastBox)?.remove(); toastBox.classList.remove('busy'); }
  if (list.some(m => m.target === toastBox || m.attributeName === 'open' || m.type === 'childList')) placeToast();
}).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] });
new MutationObserver(placeToast).observe(toastBox, { attributes: true, attributeFilter: ['class'] });

// Read aloud follows the speed chosen in Settings
if (self.SpeechSynthesisUtterance) self.SpeechSynthesisUtterance = class extends SpeechSynthesisUtterance { constructor(words) { super(words); this.rate = APP.rate || 1; } };
const hasVoice = () => document.documentElement.dataset.voice === 'yes';


// One line in a menu. Some lines carry more than a name in act, so the game keeps its own.
const row = (ico, text, act, now = '') => `<button class="line" type="button" data-do="${act}">${icon(ico)}<span>${text}</span>${now ? `<small>${now}</small>` : ''}</button>`;
