// Input and game flow: clicks find hotspots, keys drive the keypad and
// dials, a hint appears only once the room has stalled, and the door
// opens only when all three locks agree.
import { drawRoom, drawPanel, drawWin, HOT, BOOKS, W, H, INV_Y } from "./room.js";
import { newGame, say, give, progress, hintFor, pressBook, turnDial, pressKeypad, locksOpen } from "./state.js";
import { sfx } from "./audio.js";

const cv = document.getElementById("cv");
const ctx = cv.getContext("2d");
let g = newGame();
let hover = null;
let dialCursor = 0;

function pos(e) {
  const r = cv.getBoundingClientRect();
  return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
}
function inBox(p, b) { return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h; }
function hotspotAt(p) {
  // small locks first: they sit on top of the big door box
  for (const name of ["keypad", "dials", "keyhole", "plant", "poster", "drawer", "logbook", "toolbox", "shutter", "winch", "door"]) {
    if (inBox(p, HOT[name])) return name;
  }
  return null;
}
function useHint() {
  g.hintsUsed++;
  say(g, "💡 " + hintFor(g));
  progress(g);
  sfx.click();
}
function tryEscape() {
  if (locksOpen(g) === 3) {
    g.escaped = true;
    g.finishedAt = Date.now();
    sfx.door();
  } else {
    say(g, `The wheel turns a finger's width, then stops. ${3 - locksOpen(g)} lock(s) still hold.`);
    sfx.denied();
  }
}
function clickRoom(p) {
  // inventory slots
  if (p.y >= INV_Y) {
    for (let i = 0; i < 6; i++) {
      const x = 168 + i * 118;
      if (p.x >= x && p.x <= x + 106 && g.inventory[i]) {
        const item = g.inventory[i];
        if (item === "note") { g.panel = "note"; sfx.book(); return; }
        g.selected = g.selected === item ? null : item;
        say(g, g.selected ? `Holding the ${item}. Click where it belongs.` : "Hands empty.");
        sfx.click();
        return;
      }
    }
    if (p.x >= 902 && p.x <= 1052) return useHint();
    if (p.x >= 1068 && p.x <= 1218) { g = newGame(); sfx.click(); return; }
    return;
  }
  // books on the singing shelf
  for (const b of BOOKS) {
    if (p.x >= b.x && p.x <= b.x + 30 && p.y >= 166 && p.y <= 278) {
      sfx.book();
      const r = pressBook(g, b.color);
      if (r === "opened") { say(g, "A compartment clicks open behind the books!"); sfx.unlock(); }
      else if (r === "step") say(g, `The ${b.color} book hums. ${g.bookStep} of 5 in tune…`);
      else if (r === "reset") { say(g, "A sour note — the row falls silent. Start the rainbow again."); sfx.denied(); }
      else say(g, "The compartment is already open.");
      return;
    }
  }
  if (g.shelfOpen && !g.gotCrank && p.x >= 60 && p.x <= 220 && p.y >= 460 && p.y <= 552) {
    g.gotCrank = true; give(g, "crank");
    say(g, "Took the crank handle. Something in here must turn.");
    sfx.pickup();
    return;
  }
  const name = hotspotAt(p);
  if (!name) return;
  if (name === "plant") {
    if (!g.gotSmallKey) {
      g.gotSmallKey = true; give(g, "smallkey");
      say(g, "A small key, buried in the plant pot. The keeper's hiding place.");
      sfx.pickup();
    } else say(g, "Just soil and a brave little fern now.");
  } else if (name === "poster") {
    g.panel = "poster"; sfx.book();
  } else if (name === "logbook") {
    g.panel = "logbook"; sfx.book();
  } else if (name === "drawer") {
    if (!g.drawerOpen) {
      if (g.selected === "smallkey") {
        g.drawerOpen = true; progress(g); g.selected = null;
        say(g, "The small key turns. Inside: a screwdriver and a note.");
        sfx.unlock();
      } else { say(g, "Locked. A small keyhole, green with salt air."); sfx.denied(); }
    } else if (!g.gotScrewdriver) {
      g.gotScrewdriver = true; give(g, "screwdriver");
      say(g, "Took the screwdriver.");
      sfx.pickup();
    } else if (!g.readNote) {
      g.readNote = true; give(g, "note"); g.panel = "note";
      sfx.book();
    } else say(g, "The drawer is empty but for dust and sea-smell.");
  } else if (name === "toolbox") {
    if (!g.toolboxOpen) {
      if (g.selected === "screwdriver") {
        g.toolboxOpen = true; progress(g); g.selected = null;
        say(g, "Four screws sigh out. Inside gleams a brass vault key!");
        sfx.unlock();
      } else { say(g, "Screwed shut — four rusty screws. It needs a tool."); sfx.denied(); }
    } else if (!g.gotVaultKey) {
      g.gotVaultKey = true; give(g, "vaultkey");
      say(g, "Took the brass vault key. Heavy as a promise.");
      sfx.pickup();
    } else say(g, "Only oil rags left in the toolbox.");
  } else if (name === "shutter") {
    say(g, g.shutterUp
      ? "The painting: moon, wave, star — the dials' order."
      : "A shuttered painting. Its chain runs down to the winch.");
    sfx.click();
  } else if (name === "winch") {
    if (g.shutterUp) say(g, "The shutter is up. The painting watches the room.");
    else if (g.inventory.includes("crank")) {
      g.shutterUp = true; progress(g);
      say(g, "The crank bites, the chain rattles — the shutter rises on a painting!");
      sfx.crank(); setTimeout(() => sfx.unlock(), 350);
    } else { say(g, "A winch with no handle. The square socket waits for a crank."); sfx.denied(); }
  } else if (name === "keypad") {
    g.panel = "keypad"; sfx.keypad();
  } else if (name === "dials") {
    g.panel = "dials"; sfx.dial();
  } else if (name === "keyhole") {
    if (g.keyOpen) say(g, "The key lock is open. Two more, or none.");
    else if (g.selected === "vaultkey") {
      g.keyOpen = true; progress(g); g.selected = null;
      say(g, "The brass key turns like it remembers you. KEY LOCK OPEN!");
      sfx.unlock();
      if (locksOpen(g) === 3) say(g, "All three locks open — push the vault door!");
    } else { say(g, "A grand keyhole. It wants a grand key."); sfx.denied(); }
  } else if (name === "door") {
    tryEscape();
  }
}
function clickPanel(p) {
  const x = 390, y = 110, w = 500, h = 470;
  if (p.x >= x + w - 90 && p.y <= y + 56) { g.panel = null; sfx.click(); return; }
  if (g.panel === "keypad") {
    for (let i = 0; i < 9; i++) {
      const bx = x + 140 + (i % 3) * 80, by = y + 172 + Math.floor(i / 3) * 78;
      if (p.x >= bx && p.x <= bx + 64 && p.y >= by && p.y <= by + 62) return keypadDigit(String(i + 1));
    }
    if (p.x >= x + 220 && p.x <= x + 284 && p.y >= y + 406 && p.y <= y + 458) return keypadDigit("0");
  } else if (g.panel === "dials") {
    for (let i = 0; i < 3; i++) {
      const cx = x + 110 + i * 140, cy = y + 230;
      if (Math.hypot(p.x - cx, p.y - cy) <= 66) return dialTurn(i);
    }
  }
}
function keypadDigit(d) {
  if (g.keypadOpen) return;
  sfx.keypad();
  const r = pressKeypad(g, d);
  if (r === "opened") { say(g, "04:17 — the tide's own hour. KEYPAD LOCK OPEN!"); sfx.unlock(); }
  else if (r === "wrong") { say(g, "A flat buzz. Wrong code — the room keeps its secret."); sfx.denied(); }
}
function dialTurn(i) {
  if (g.dialOpen) return;
  sfx.dial();
  if (turnDial(g, i)) { say(g, "Moon, wave, star — the dials sigh open. DIAL LOCK OPEN!"); sfx.unlock(); }
}
cv.addEventListener("click", (e) => {
  const p = pos(e);
  g.clicks++;
  if (g.escaped) {
    if (p.x >= W / 2 - 150 && p.x <= W / 2 + 150 && p.y >= 460 && p.y <= 524) g = newGame();
    return;
  }
  if (g.panel) clickPanel(p); else clickRoom(p);
});
cv.addEventListener("mousemove", (e) => { hover = g.panel ? null : hotspotAt(pos(e)); });
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { g.panel = null; return; }
  if (e.key === "h" || e.key === "H") return useHint();
  if (g.panel === "keypad" && /^[0-9]$/.test(e.key)) return keypadDigit(e.key);
  if (/^[1-6]$/.test(e.key)) {
    const item = g.inventory[Number(e.key) - 1];
    if (item) { g.selected = g.selected === item ? null : item; sfx.click(); }
    return;
  }
  if (g.panel === "dials") {
    if (e.key === "ArrowLeft") dialCursor = (dialCursor + 2) % 3;
    if (e.key === "ArrowRight") dialCursor = (dialCursor + 1) % 3;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") dialTurn(dialCursor);
  }
});
// a hint only once the room has stalled for 45 seconds
setInterval(() => {
  if (!g.escaped && Date.now() - g.lastProgressAt > 45000) {
    g.lastProgressAt = Date.now();
    say(g, "💡 " + hintFor(g));
  }
}, 5000);
setInterval(() => sfx.wave(), 9000);
function frame(t) {
  if (g.escaped) drawWin(ctx, g, t);
  else {
    drawRoom(ctx, g, t, hover);
    if (g.panel) drawPanel(ctx, g);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// hooks for screenshot tooling and automated playtests
window.__vault = { get game() { return g; }, clickRoom, keypadDigit, dialTurn };
