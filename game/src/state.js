// The vault's whole logic: what you hold, what is open, and the clue chain.
// Chain: plant pot hides a small key -> desk drawer (screwdriver + note)
// -> books in rainbow order -> crank handle -> winch lifts the shutter and
// shows the dial symbols -> screwdriver opens the toolbox -> vault key.
// The keypad code hides in plain sight on the tide poster: HIGH TIDE 04:17.
export const KEYPAD_CODE = "0417";
export const DIAL_ANSWER = ["moon", "wave", "star"];
export const BOOK_ORDER = ["red", "orange", "yellow", "green", "blue"];
export const DIAL_FACES = ["moon", "star", "wave", "sun", "anchor", "shell"];

export function newGame() {
  return {
    startedAt: Date.now(), finishedAt: null, clicks: 0, hintsUsed: 0,
    lastProgressAt: Date.now(),
    inventory: [], selected: null,
    gotSmallKey: false, drawerOpen: false, gotScrewdriver: false, readNote: false,
    bookStep: 0, shelfOpen: false, gotCrank: false, shutterUp: false,
    toolboxOpen: false, gotVaultKey: false,
    keypadOpen: false, dialOpen: false, keyOpen: false,
    keypadEntry: "", dials: ["sun", "anchor", "shell"],
    panel: null, message: "The tide is rising. Three locks bar the vault door.",
    messageAt: Date.now(), escaped: false,
  };
}
export function say(g, text) { g.message = text; g.messageAt = Date.now(); }
export function progress(g) { g.lastProgressAt = Date.now(); }
export function give(g, item) {
  if (!g.inventory.includes(item)) g.inventory.push(item);
  progress(g);
}
export function locksOpen(g) {
  return (g.keypadOpen ? 1 : 0) + (g.dialOpen ? 1 : 0) + (g.keyOpen ? 1 : 0);
}
export function hintFor(g) {
  if (!g.gotSmallKey) return "Something glints in the plant pot by the window.";
  if (!g.drawerOpen) return "Select the small key, then click the desk drawer.";
  if (!g.shelfOpen) return "The note says the books sing in rainbow order. Red first.";
  if (!g.gotCrank) return "The shelf compartment holds a crank handle. Take it.";
  if (!g.shutterUp) return "Fit the crank to the winch under the shutter and turn it.";
  if (!g.toolboxOpen) return "Select the screwdriver, then click the screwed-shut toolbox.";
  if (!g.gotVaultKey) return "Take the brass vault key from the toolbox.";
  if (!g.keypadOpen) return "The tide poster knows the keypad code. Read it closely.";
  if (!g.dialOpen) return "The shutter painting shows the three dial symbols, left to right.";
  if (!g.keyOpen) return "Select the vault key, then click the keyhole lock.";
  return "All three locks are open. Push the vault door!";
}
export function pressBook(g, color) {
  if (g.shelfOpen) return "already";
  if (color === BOOK_ORDER[g.bookStep]) {
    g.bookStep++; progress(g);
    if (g.bookStep === BOOK_ORDER.length) { g.shelfOpen = true; return "opened"; }
    return "step";
  }
  g.bookStep = 0;
  return "reset";
}
export function turnDial(g, i) {
  const cur = DIAL_FACES.indexOf(g.dials[i]);
  g.dials[i] = DIAL_FACES[(cur + 1) % DIAL_FACES.length];
  if (g.dials.every((d, j) => d === DIAL_ANSWER[j])) { g.dialOpen = true; progress(g); return true; }
  return false;
}
export function pressKeypad(g, digit) {
  if (g.keypadEntry.length >= 4) g.keypadEntry = "";
  g.keypadEntry += digit;
  if (g.keypadEntry.length === 4) {
    if (g.keypadEntry === KEYPAD_CODE) { g.keypadOpen = true; progress(g); return "opened"; }
    g.keypadEntry = "";
    return "wrong";
  }
  return "typing";
}
