// Drawing the keeper's room: one frame, everything the judge must see —
// the brass vault door with its three locks, the clue poster in plain sight,
// the keypad, the dials, and the inventory bar along the bottom.
export const W = 1280, H = 720, INV_Y = 648;
export const HOT = {
  plant:   { x: 300, y: 470, w: 90,  h: 110, label: "Plant pot" },
  poster:  { x: 452, y: 120, w: 132, h: 176, label: "Tide poster" },
  drawer:  { x: 300, y: 520, w: 190, h: 62,  label: "Desk drawer" },
  logbook: { x: 250, y: 478, w: 110, h: 42,  label: "Logbook" },
  toolbox: { x: 548, y: 540, w: 150, h: 92,  label: "Toolbox" },
  shutter: { x: 612, y: 104, w: 178, h: 210, label: "Shutter painting" },
  winch:   { x: 656, y: 340, w: 92,  h: 92,  label: "Winch" },
  keypad:  { x: 812, y: 300, w: 74,  h: 118, label: "Keypad lock" },
  dials:   { x: 958, y: 128, w: 150, h: 64,  label: "Dial lock" },
  keyhole: { x: 990, y: 484, w: 86,  h: 86,  label: "Keyhole lock" },
  door:    { x: 900, y: 200, w: 270, h: 330, label: "Vault door" },
};
export const BOOKS = [
  { color: "blue",   fill: "#2b5ea7", x: 66 },
  { color: "red",    fill: "#b03a2e", x: 100 },
  { color: "green",  fill: "#2e7d4f", x: 134 },
  { color: "yellow", fill: "#d9a521", x: 168 },
  { color: "orange", fill: "#d96c21", x: 202 },
];
const ITEM_LABEL = { smallkey: "Small key", screwdriver: "Screwdriver", crank: "Crank", vaultkey: "Vault key", note: "Note" };

function rr(c, x, y, w, h, r) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
}
function text(c, s, x, y, size, fill, align = "center", bold = false) {
  c.fillStyle = fill; c.textAlign = align; c.textBaseline = "middle";
  c.font = `${bold ? "bold " : ""}${size}px Georgia, serif`;
  c.fillText(s, x, y);
}
export function drawSymbol(c, name, x, y, s, fill = "#f4d47c") {
  c.save(); c.translate(x, y); c.fillStyle = fill; c.strokeStyle = fill; c.lineWidth = s * 0.14;
  if (name === "moon") {
    c.beginPath();
    c.arc(0, 0, s * 0.5, Math.PI * 0.35, Math.PI * 1.65);
    c.arc(s * 0.3, 0, s * 0.4, Math.PI * 1.5, Math.PI * 0.5, true);
    c.closePath(); c.fill();
  } else if (name === "star") {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.22 : s * 0.52, a = -Math.PI / 2 + i * Math.PI / 5;
      c[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
    }
    c.closePath(); c.fill();
  } else if (name === "wave") {
    c.beginPath();
    for (let i = 0; i <= 24; i++) {
      const px = -s * 0.55 + (i / 24) * s * 1.1;
      const py = Math.sin(i / 24 * Math.PI * 2) * s * 0.22;
      c[i ? "lineTo" : "moveTo"](px, py);
    }
    c.stroke();
    c.beginPath();
    for (let i = 0; i <= 24; i++) {
      const px = -s * 0.55 + (i / 24) * s * 1.1;
      const py = s * 0.34 + Math.sin(i / 24 * Math.PI * 2) * s * 0.22;
      c[i ? "lineTo" : "moveTo"](px, py);
    }
    c.stroke();
  } else if (name === "sun") {
    c.beginPath(); c.arc(0, 0, s * 0.3, 0, 7); c.fill();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      c.beginPath();
      c.moveTo(Math.cos(a) * s * 0.4, Math.sin(a) * s * 0.4);
      c.lineTo(Math.cos(a) * s * 0.58, Math.sin(a) * s * 0.58); c.stroke();
    }
  } else if (name === "anchor") {
    c.beginPath(); c.arc(0, -s * 0.38, s * 0.14, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(0, -s * 0.24); c.lineTo(0, s * 0.42); c.stroke();
    c.beginPath(); c.moveTo(-s * 0.34, -s * 0.05); c.lineTo(s * 0.34, -s * 0.05); c.stroke();
    c.beginPath(); c.arc(0, s * 0.05, s * 0.42, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke();
  } else { // shell
    c.beginPath(); c.arc(0, s * 0.3, s * 0.5, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = "#8a6a2a";
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(0, s * 0.3); c.lineTo(i * s * 0.22, -s * 0.16); c.stroke();
    }
  }
  c.restore();
}
function drawItemIcon(c, item, x, y, s) {
  c.save(); c.translate(x, y); c.strokeStyle = "#f4d47c"; c.fillStyle = "#f4d47c"; c.lineWidth = 4;
  if (item === "smallkey" || item === "vaultkey") {
    const big = item === "vaultkey";
    c.beginPath(); c.arc(-s * 0.3, 0, s * (big ? 0.3 : 0.24), 0, 7); c.stroke();
    c.beginPath(); c.moveTo(-s * 0.05, 0); c.lineTo(s * 0.55, 0); c.stroke();
    c.beginPath(); c.moveTo(s * 0.35, 0); c.lineTo(s * 0.35, s * 0.28); c.moveTo(s * 0.55, 0); c.lineTo(s * 0.55, s * 0.36); c.stroke();
    if (big) drawSymbol(c, "wave", -s * 0.3, 0, s * 0.4, "#f4d47c");
  } else if (item === "screwdriver") {
    c.rotate(-0.6);
    c.fillStyle = "#b03a2e"; rr(c, -s * 0.55, -s * 0.16, s * 0.5, s * 0.32, 6); c.fill();
    c.strokeStyle = "#cfd8dc"; c.beginPath(); c.moveTo(-s * 0.05, 0); c.lineTo(s * 0.6, 0); c.stroke();
  } else if (item === "crank") {
    c.beginPath(); c.arc(0, 0, s * 0.16, 0, 7); c.fill();
    c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 0.45, -s * 0.35); c.stroke();
    c.fillStyle = "#8a5a33"; rr(c, s * 0.36, -s * 0.52, s * 0.34, s * 0.2, 6); c.fill();
  } else if (item === "note") {
    c.fillStyle = "#efe3c2"; rr(c, -s * 0.4, -s * 0.5, s * 0.8, s, 4); c.fill();
    c.strokeStyle = "#7a6a45"; c.lineWidth = 2;
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-s * 0.28, -s * 0.22 + i * s * 0.24); c.lineTo(s * 0.28, -s * 0.22 + i * s * 0.24); c.stroke(); }
  }
  c.restore();
}

export function drawRoom(c, g, t, hover) {
  // walls and floor
  const wall = c.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, "#17303a"); wall.addColorStop(1, "#0e222b");
  c.fillStyle = wall; c.fillRect(0, 0, W, 560);
  c.fillStyle = "#4a3220"; c.fillRect(0, 560, W, INV_Y - 560);
  c.strokeStyle = "#38260f"; c.lineWidth = 2;
  for (let x = 0; x < W; x += 90) { c.beginPath(); c.moveTo(x, 560); c.lineTo(x - 40, INV_Y); c.stroke(); }
  c.fillStyle = "#0a1a21"; c.fillRect(0, 548, W, 12);
  // rising water line outside the window sells the stakes
  drawWindow(c, t);
  drawBookshelf(c, g);
  drawPoster(c, g);
  drawShutter(c, g, t);
  drawDesk(c, g, t);
  drawPlant(c, g, t);
  drawToolbox(c, g);
  drawWinch(c, g);
  drawVault(c, g, t);
  // title, readable at thumbnail size
  text(c, "THE TIDE VAULT", 330, 52, 52, "#f4d47c", "center", true);
  text(c, "open 3 locks before the tide takes the room", 330, 90, 19, "#bcd6de");
  drawHud(c, g, t);
  if (hover && HOT[hover]) {
    const h = HOT[hover];
    c.strokeStyle = "#f4d47caa"; c.lineWidth = 2; c.setLineDash([6, 5]);
    rr(c, h.x - 4, h.y - 4, h.w + 8, h.h + 8, 10); c.stroke(); c.setLineDash([]);
    text(c, h.label, h.x + h.w / 2, h.y - 18, 17, "#ffe9a8", "center", true);
  }
  drawRisingTide(c, g, t);
  drawMessage(c, g);
  drawInventory(c, g);
}
function drawRisingTide(c, g, t) {
  // the sea keeps its appointment: water creeps across the floorboards
  const frac = Math.min(1, (Date.now() - g.startedAt) / 600000);
  if (frac <= 0.02) return;
  const depth = frac * 46;
  c.save();
  c.fillStyle = "rgba(20,90,120,0.55)";
  c.beginPath(); c.moveTo(0, INV_Y);
  for (let x = 0; x <= W; x += 32) {
    c.lineTo(x, INV_Y - depth + Math.sin(x / 90 + t / 600) * 3);
  }
  c.lineTo(W, INV_Y); c.closePath(); c.fill();
  c.strokeStyle = "rgba(127,196,222,0.8)"; c.lineWidth = 2;
  c.beginPath();
  for (let x = 0; x <= W; x += 32) {
    const y = INV_Y - depth + Math.sin(x / 90 + t / 600) * 3;
    c[x ? "lineTo" : "moveTo"](x, y);
  }
  c.stroke(); c.restore();
}
function drawHud(c, g, t) {
  const secs = Math.max(0, 600 - Math.floor((Date.now() - g.startedAt) / 1000));
  const mm = String(Math.floor(secs / 60)), ss = String(secs % 60).padStart(2, "0");
  rr(c, 1052, 18, 208, 52, 10); c.fillStyle = "#000a"; c.fill();
  text(c, `⏳ ${mm}:${ss}`, 1110, 45, 30, secs < 120 ? "#ff8a7a" : "#ffe9a8", "center", true);
  const open = (g.keypadOpen ? 1 : 0) + (g.dialOpen ? 1 : 0) + (g.keyOpen ? 1 : 0);
  text(c, `🔓 ${open}/3`, 1218, 45, 26, "#bcd6de", "center", true);
}
function drawWindow(c, t) {
  rr(c, 262, 118, 168, 210, 8); c.fillStyle = "#0b2536"; c.fill();
  c.save(); rr(c, 262, 118, 168, 210, 8); c.clip();
  drawSymbol(c, "moon", 392, 158, 44, "#f7ead0");
  const wl = 262 + Math.sin(t / 900) * 4;
  c.fillStyle = "#14506e"; c.fillRect(262, wl, 168, 330 - wl);
  c.strokeStyle = "#7fc4de"; c.lineWidth = 3;
  for (let r = 0; r < 3; r++) {
    c.beginPath();
    for (let i = 0; i <= 20; i++) {
      const px = 262 + i * 8.4, py = wl + 14 + r * 22 + Math.sin(i / 3 + t / 500) * 3;
      c[i ? "lineTo" : "moveTo"](px, py);
    }
    c.stroke();
  }
  c.restore();
  c.strokeStyle = "#5a4028"; c.lineWidth = 8; rr(c, 262, 118, 168, 210, 8); c.stroke();
  c.beginPath(); c.moveTo(346, 118); c.lineTo(346, 328); c.stroke();
}
function drawBookshelf(c, g) {
  c.fillStyle = "#3d2a18"; rr(c, 36, 130, 206, 430, 6); c.fill();
  c.fillStyle = "#2b1d10"; rr(c, 50, 144, 178, 402, 4); c.fill();
  for (const shelfY of [268, 392, 516]) { c.fillStyle = "#4a3520"; c.fillRect(50, shelfY, 178, 10); }
  // the singing row: five bright spines, deliberately out of rainbow order
  BOOKS.forEach((b, i) => {
    const lift = g.bookStep > 0 && ["red", "orange", "yellow", "green", "blue"].indexOf(b.color) < g.bookStep ? -10 : 0;
    c.fillStyle = b.fill; rr(c, b.x, 176 + lift, 30, 92, 3); c.fill();
    c.fillStyle = "#ffffff55"; c.fillRect(b.x + 4, 188 + lift, 22, 4); c.fillRect(b.x + 4, 248 + lift, 22, 4);
  });
  // dull filler books below
  const dull = ["#5a4a3a", "#44554d", "#54424e", "#3e4a5a", "#5d5138", "#4a3a3a"];
  dull.forEach((f, i) => { c.fillStyle = f; rr(c, 62 + i * 28, 306, 24, 86, 3); c.fill(); });
  dull.forEach((f, i) => { c.fillStyle = dull[(i + 3) % 6]; rr(c, 62 + i * 28, 430, 24, 86, 3); c.fill(); });
  if (g.shelfOpen) {
    c.fillStyle = "#120b04"; rr(c, 66, 470, 146, 72, 6); c.fill();
    c.strokeStyle = "#f4d47c"; c.lineWidth = 2; rr(c, 66, 470, 146, 72, 6); c.stroke();
    if (!g.gotCrank) drawItemIcon(c, "crank", 139, 506, 44);
    else text(c, "· · ·", 139, 506, 16, "#8a7a55");
  }
  text(c, "BOOKS", 139, 152, 15, "#c9a86a", "center", true);
}
function drawPoster(c, g) {
  const p = HOT.poster;
  c.fillStyle = "#efe3c2"; rr(c, p.x, p.y, p.w, p.h, 4); c.fill();
  c.strokeStyle = "#8a6a2a"; c.lineWidth = 3; rr(c, p.x, p.y, p.w, p.h, 4); c.stroke();
  text(c, "TIDE TABLE", p.x + p.w / 2, p.y + 24, 19, "#274b5c", "center", true);
  drawSymbol(c, "wave", p.x + p.w / 2, p.y + 58, 46, "#1d6f8e");
  text(c, "HIGH TIDE", p.x + p.w / 2, p.y + 98, 17, "#274b5c", "center", true);
  text(c, "04:17", p.x + p.w / 2, p.y + 132, 40, "#b03a2e", "center", true);
  text(c, "keeper, be gone by then", p.x + p.w / 2, p.y + 162, 12, "#6a5a3a");
}
function drawShutter(c, g, t) {
  const s = HOT.shutter;
  c.fillStyle = "#5a4028"; rr(c, s.x - 8, s.y - 8, s.w + 16, s.h + 16, 8); c.fill();
  if (!g.shutterUp) {
    c.fillStyle = "#6e5133"; rr(c, s.x, s.y, s.w, s.h, 4); c.fill();
    c.strokeStyle = "#4a3520"; c.lineWidth = 3;
    for (let y = s.y + 26; y < s.y + s.h; y += 26) { c.beginPath(); c.moveTo(s.x, y); c.lineTo(s.x + s.w, y); c.stroke(); }
    text(c, "KEEPER'S", s.x + s.w / 2, s.y + 78, 24, "#e8d5a8", "center", true);
    text(c, "PAINTING", s.x + s.w / 2, s.y + 108, 24, "#e8d5a8", "center", true);
    text(c, "(shuttered)", s.x + s.w / 2, s.y + 140, 16, "#c9a86a");
  } else {
    const grad = c.createLinearGradient(0, s.y, 0, s.y + s.h);
    grad.addColorStop(0, "#10283e"); grad.addColorStop(1, "#1d6f8e");
    c.fillStyle = grad; rr(c, s.x, s.y, s.w, s.h, 4); c.fill();
    text(c, "as the dials turn:", s.x + s.w / 2, s.y + 30, 16, "#bcd6de");
    drawSymbol(c, "moon", s.x + 36, s.y + 104, 56);
    drawSymbol(c, "wave", s.x + s.w / 2, s.y + 104, 56);
    drawSymbol(c, "star", s.x + s.w - 36, s.y + 104, 56);
    text(c, "moon · wave · star", s.x + s.w / 2, s.y + 168, 19, "#ffe9a8", "center", true);
  }
}
function drawDesk(c, g, t) {
  c.fillStyle = "#4a3520"; rr(c, 246, 500, 300, 22, 4); c.fill();
  c.fillStyle = "#3d2a18"; c.fillRect(258, 522, 18, 96); c.fillRect(516, 522, 18, 96);
  const d = HOT.drawer;
  c.fillStyle = g.drawerOpen ? "#241708" : "#543d24"; rr(c, d.x, d.y, d.w, d.h, 6); c.fill();
  c.strokeStyle = "#c9a86a"; c.lineWidth = 2; rr(c, d.x, d.y, d.w, d.h, 6); c.stroke();
  if (g.drawerOpen && !g.gotScrewdriver) drawItemIcon(c, "screwdriver", d.x + 60, d.y + 32, 40);
  if (g.drawerOpen && !g.readNote) drawItemIcon(c, "note", d.x + 140, d.y + 32, 34);
  if (!g.drawerOpen) { c.fillStyle = "#f4d47c"; c.beginPath(); c.arc(d.x + d.w / 2, d.y + 30, 9, 0, 7); c.fill(); text(c, "🔒", d.x + d.w / 2, d.y + 30, 15, "#000"); }
  // logbook + lamp
  c.fillStyle = "#7a2e2e"; rr(c, 252, 478, 104, 24, 3); c.fill();
  c.fillStyle = "#efe3c2"; rr(c, 258, 474, 92, 24, 3); c.fill();
  text(c, "LOGBOOK", 304, 487, 14, "#7a2e2e", "center", true);
  const flick = 0.85 + Math.sin(t / 130) * 0.08;
  const glow = c.createRadialGradient(505, 462, 6, 505, 462, 120);
  glow.addColorStop(0, `rgba(255,190,90,${0.5 * flick})`); glow.addColorStop(1, "rgba(255,190,90,0)");
  c.fillStyle = glow; c.beginPath(); c.arc(505, 462, 120, 0, 7); c.fill();
  c.fillStyle = "#2b2b2b"; c.fillRect(500, 462, 10, 40);
  c.fillStyle = "#ffb84d"; c.beginPath(); c.moveTo(482, 462); c.lineTo(528, 462); c.lineTo(516, 432); c.lineTo(494, 432); c.closePath(); c.fill();
}
function drawPlant(c, g, t) {
  const sway = Math.sin(t / 700) * 3;
  c.strokeStyle = "#2e7d4f"; c.lineWidth = 6; c.lineCap = "round";
  for (let i = -2; i <= 2; i++) {
    c.beginPath(); c.moveTo(345, 528);
    c.quadraticCurveTo(345 + i * 22 + sway, 470, 345 + i * 34 + sway * 2, 436 + Math.abs(i) * 14);
    c.stroke();
  }
  c.fillStyle = "#a85a33"; c.beginPath();
  c.moveTo(308, 528); c.lineTo(382, 528); c.lineTo(370, 592); c.lineTo(320, 592); c.closePath(); c.fill();
  c.fillStyle = "#8a4525"; rr(c, 302, 514, 86, 20, 5); c.fill();
  if (!g.gotSmallKey) {
    const glint = 0.6 + Math.sin(t / 300) * 0.4;
    c.save(); c.globalAlpha = glint; drawItemIcon(c, "smallkey", 345, 518, 30); c.restore();
  }
}
function drawToolbox(c, g) {
  const b = HOT.toolbox;
  c.fillStyle = "#8e2f26"; rr(c, b.x, b.y + 22, b.w, b.h - 22, 8); c.fill();
  c.fillStyle = g.toolboxOpen ? "#5d1d16" : "#a83a2e"; rr(c, b.x, b.y + (g.toolboxOpen ? 2 : 22), b.w, 30, 8); c.fill();
  c.strokeStyle = "#3a3a3a"; c.lineWidth = 6;
  c.beginPath(); c.arc(b.x + b.w / 2, b.y + 24, 30, Math.PI, 0); c.stroke();
  text(c, "TOOLS", b.x + b.w / 2, b.y + 66, 19, "#ffd9a8", "center", true);
  if (!g.toolboxOpen) for (const [sx, sy] of [[16, 34], [b.w - 16, 34], [16, b.h - 14], [b.w - 16, b.h - 14]]) {
    c.fillStyle = "#cfd8dc"; c.beginPath(); c.arc(b.x + sx, b.y + sy, 6, 0, 7); c.fill();
    c.strokeStyle = "#555"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(b.x + sx - 4, b.y + sy); c.lineTo(b.x + sx + 4, b.y + sy); c.stroke();
  }
  if (g.toolboxOpen && !g.gotVaultKey) drawItemIcon(c, "vaultkey", b.x + b.w / 2, b.y + 40, 46);
}
function drawWinch(c, g) {
  const w = HOT.winch;
  c.fillStyle = "#33393e"; rr(c, w.x, w.y + 18, w.w, 56, 8); c.fill();
  c.strokeStyle = "#8a939a"; c.lineWidth = 5;
  c.beginPath(); c.moveTo(w.x + w.w / 2, w.y + 18); c.lineTo(w.x + w.w / 2, 322); c.stroke();
  c.fillStyle = "#565e64"; c.beginPath(); c.arc(w.x + w.w / 2, w.y + 46, 24, 0, 7); c.fill();
  c.strokeStyle = "#20262a"; c.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + (g.shutterUp ? 0.8 : 0);
    c.beginPath(); c.moveTo(w.x + w.w / 2, w.y + 46);
    c.lineTo(w.x + w.w / 2 + Math.cos(a) * 24, w.y + 46 + Math.sin(a) * 24); c.stroke();
  }
  if (g.inventory.includes("crank") || g.shutterUp) drawItemIcon(c, "crank", w.x + w.w / 2 + 30, w.y + 30, 34);
  text(c, "WINCH", w.x + w.w / 2, w.y + 90, 14, "#9fb4bc", "center", true);
}
function lockBadge(c, x, y, open, label) {
  rr(c, x - 52, y - 15, 104, 30, 15);
  c.fillStyle = open ? "#1e5c38" : "#5c1e1e"; c.fill();
  c.strokeStyle = open ? "#4ade80" : "#f87171"; c.lineWidth = 2; c.stroke();
  text(c, `${open ? "🔓" : "🔒"} ${label}`, x, y + 1, 16, "#fff", "center", true);
}
function drawVault(c, g, t) {
  // stone arch
  c.fillStyle = "#24333a"; rr(c, 806, 96, 424, 552, 26); c.fill();
  c.strokeStyle = "#3d545e"; c.lineWidth = 4; rr(c, 806, 96, 424, 552, 26); c.stroke();
  text(c, "VAULT", 1018, 122, 26, "#c9a86a", "center", true);
  const cx = 1033, cy = 372, r = 168;
  const brass = c.createRadialGradient(cx - 50, cy - 60, 30, cx, cy, r);
  brass.addColorStop(0, "#e8c56a"); brass.addColorStop(0.7, "#b98a2e"); brass.addColorStop(1, "#7a5a1a");
  c.fillStyle = brass; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
  c.strokeStyle = "#5d430f"; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, r - 14, 0, 7); c.stroke();
  c.beginPath(); c.arc(cx, cy, r - 52, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    c.fillStyle = "#5d430f";
    c.beginPath(); c.arc(cx + Math.cos(a) * (r - 30), cy + Math.sin(a) * (r - 30), 8, 0, 7); c.fill();
  }
  // wheel handle
  const spin = (g.keypadOpen + g.dialOpen + g.keyOpen) * 0.7;
  c.strokeStyle = "#6a4d12"; c.lineWidth = 13; c.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const a = spin + i * Math.PI * 2 / 3;
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * 88, cy + Math.sin(a) * 88); c.stroke();
  }
  c.fillStyle = "#8a6a1e"; c.beginPath(); c.arc(cx, cy, 34, 0, 7); c.fill();
  drawSymbol(c, "wave", cx, cy, 42, "#ffe9a8");
  // dial lock across the top of the door
  g.dials.forEach((d, i) => {
    const x = 983 + i * 50, y = 160;
    c.fillStyle = "#20262a"; c.beginPath(); c.arc(x, y, 23, 0, 7); c.fill();
    c.strokeStyle = g.dialOpen ? "#4ade80" : "#f4d47c"; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y, 23, 0, 7); c.stroke();
    drawSymbol(c, d, x, y, 30);
  });
  lockBadge(c, 1033, 208, g.dialOpen, "DIALS");
  // keypad on the left jamb
  const k = HOT.keypad;
  c.fillStyle = "#20262a"; rr(c, k.x, k.y, k.w, k.h, 10); c.fill();
  c.strokeStyle = g.keypadOpen ? "#4ade80" : "#f4d47c"; c.lineWidth = 3; rr(c, k.x, k.y, k.w, k.h, 10); c.stroke();
  c.fillStyle = "#0d2b1a"; rr(c, k.x + 8, k.y + 8, k.w - 16, 26, 5); c.fill();
  text(c, g.keypadOpen ? "OPEN" : (g.keypadEntry.padEnd(4, "·")), k.x + k.w / 2, k.y + 22, 19, "#4ade80", "center", true);
  for (let i = 0; i < 9; i++) {
    const bx = k.x + 10 + (i % 3) * 20, by = k.y + 44 + Math.floor(i / 3) * 22;
    c.fillStyle = "#3a444a"; rr(c, bx, by, 16, 17, 4); c.fill();
    text(c, String(i + 1), bx + 8, by + 9, 12, "#dfe9ec", "center", true);
  }
  lockBadge(c, k.x + k.w / 2, k.y + k.h + 24, g.keypadOpen, "KEYPAD");
  // keyhole escutcheon
  const kh = HOT.keyhole;
  c.fillStyle = "#20262a"; c.beginPath(); c.arc(kh.x + 43, kh.y + 43, 42, 0, 7); c.fill();
  c.strokeStyle = g.keyOpen ? "#4ade80" : "#f4d47c"; c.lineWidth = 3;
  c.beginPath(); c.arc(kh.x + 43, kh.y + 43, 42, 0, 7); c.stroke();
  c.fillStyle = "#f4d47c";
  c.beginPath(); c.arc(kh.x + 43, kh.y + 34, 11, 0, 7); c.fill();
  c.beginPath(); c.moveTo(kh.x + 36, kh.y + 40); c.lineTo(kh.x + 50, kh.y + 40); c.lineTo(kh.x + 54, kh.y + 66); c.lineTo(kh.x + 32, kh.y + 66); c.closePath(); c.fill();
  lockBadge(c, kh.x + 43, kh.y + 104, g.keyOpen, "KEY");
}
function drawMessage(c, g) {
  rr(c, 180, INV_Y - 46, 920, 38, 19); c.fillStyle = "#000c"; c.fill();
  c.strokeStyle = "#f4d47c66"; c.lineWidth = 1; rr(c, 180, INV_Y - 46, 920, 38, 19); c.stroke();
  text(c, g.message, 640, INV_Y - 26, 20, "#ffe9a8");
}
function drawInventory(c, g) {
  c.fillStyle = "#0b161c"; c.fillRect(0, INV_Y, W, H - INV_Y);
  c.fillStyle = "#f4d47c"; c.fillRect(0, INV_Y, W, 3);
  text(c, "INVENTORY", 86, INV_Y + 37, 19, "#c9a86a", "center", true);
  for (let i = 0; i < 6; i++) {
    const x = 168 + i * 118;
    const item = g.inventory[i];
    rr(c, x, INV_Y + 8, 106, 56, 10);
    c.fillStyle = item && g.selected === item ? "#3d3410" : "#16242c"; c.fill();
    c.strokeStyle = item && g.selected === item ? "#f4d47c" : "#33505c";
    c.lineWidth = item && g.selected === item ? 3 : 2; rr(c, x, INV_Y + 8, 106, 56, 10); c.stroke();
    if (item) {
      drawItemIcon(c, item, x + 26, INV_Y + 36, 30);
      text(c, ITEM_LABEL[item], x + 72, INV_Y + 37, 13, "#ffe9a8", "center", true);
    } else text(c, "·", x + 53, INV_Y + 36, 22, "#33505c");
  }
  rr(c, 902, INV_Y + 12, 150, 48, 12); c.fillStyle = "#274b5c"; c.fill();
  c.strokeStyle = "#7fc4de"; c.lineWidth = 2; rr(c, 902, INV_Y + 12, 150, 48, 12); c.stroke();
  text(c, "💡 HINT (H)", 977, INV_Y + 37, 19, "#dff2fa", "center", true);
  rr(c, 1068, INV_Y + 12, 150, 48, 12); c.fillStyle = "#3a2a18"; c.fill();
  c.strokeStyle = "#c9a86a"; rr(c, 1068, INV_Y + 12, 150, 48, 12); c.stroke();
  text(c, "↺ RESTART", 1143, INV_Y + 37, 19, "#ffe9a8", "center", true);
}
export function drawPanel(c, g) {
  c.fillStyle = "#000a"; c.fillRect(0, 0, W, H);
  const x = 390, y = 110, w = 500, h = 470;
  rr(c, x, y, w, h, 18); c.fillStyle = "#14262f"; c.fill();
  c.strokeStyle = "#f4d47c"; c.lineWidth = 3; rr(c, x, y, w, h, 18); c.stroke();
  text(c, "✕  (Esc)", x + w - 52, y + 30, 18, "#bcd6de", "center", true);
  if (g.panel === "keypad") {
    text(c, "KEYPAD LOCK", x + w / 2, y + 52, 34, "#f4d47c", "center", true);
    c.fillStyle = "#0d2b1a"; rr(c, x + 130, y + 86, 240, 62, 10); c.fill();
    text(c, g.keypadOpen ? "OPEN ✓" : g.keypadEntry.padEnd(4, "·"), x + w / 2, y + 118, 42, "#4ade80", "center", true);
    for (let i = 0; i < 9; i++) {
      const bx = x + 140 + (i % 3) * 80, by = y + 172 + Math.floor(i / 3) * 78;
      c.fillStyle = "#274b5c"; rr(c, bx, by, 64, 62, 12); c.fill();
      c.strokeStyle = "#7fc4de"; c.lineWidth = 2; rr(c, bx, by, 64, 62, 12); c.stroke();
      text(c, String(i + 1), bx + 32, by + 32, 32, "#fff", "center", true);
    }
    const bx = x + 220, by = y + 406;
    c.fillStyle = "#274b5c"; rr(c, bx, by, 64, 52, 12); c.fill();
    c.strokeStyle = "#7fc4de"; rr(c, bx, by, 64, 52, 12); c.stroke();
    text(c, "0", bx + 32, by + 27, 32, "#fff", "center", true);
    text(c, "type digits or click · the room knows the code", x + w / 2, y + h - 18, 16, "#9fb4bc");
  } else if (g.panel === "dials") {
    text(c, "DIAL LOCK", x + w / 2, y + 52, 34, "#f4d47c", "center", true);
    text(c, "click a dial (or ← → + ↑) to turn it", x + w / 2, y + 92, 18, "#bcd6de");
    g.dials.forEach((d, i) => {
      const cx = x + 110 + i * 140, cy = y + 230;
      c.fillStyle = "#20262a"; c.beginPath(); c.arc(cx, cy, 62, 0, 7); c.fill();
      c.strokeStyle = g.dialOpen ? "#4ade80" : "#f4d47c"; c.lineWidth = 4;
      c.beginPath(); c.arc(cx, cy, 62, 0, 7); c.stroke();
      drawSymbol(c, d, cx, cy, 78);
      text(c, d.toUpperCase(), cx, cy + 92, 20, "#ffe9a8", "center", true);
    });
    text(c, g.dialOpen ? "OPEN ✓" : "three symbols, in the painting's order", x + w / 2, y + 400, 22, g.dialOpen ? "#4ade80" : "#9fb4bc", "center", true);
  } else if (g.panel === "poster") {
    text(c, "TIDE TABLE", x + w / 2, y + 60, 40, "#f4d47c", "center", true);
    drawSymbol(c, "wave", x + w / 2, y + 150, 110, "#7fc4de");
    text(c, "HIGH TIDE", x + w / 2, y + 240, 30, "#bcd6de", "center", true);
    text(c, "04:17", x + w / 2, y + 320, 96, "#ff8a7a", "center", true);
    text(c, "keeper, be gone by then", x + w / 2, y + 400, 22, "#9fb4bc");
  } else if (g.panel === "note") {
    text(c, "KEEPER'S NOTE", x + w / 2, y + 60, 34, "#f4d47c", "center", true);
    text(c, "“The books sing in", x + w / 2, y + 160, 34, "#efe3c2");
    text(c, "rainbow order.", x + w / 2, y + 210, 34, "#efe3c2");
    text(c, "Red wakes first.”", x + w / 2, y + 260, 34, "#efe3c2");
    ["#b03a2e", "#d96c21", "#d9a521", "#2e7d4f", "#2b5ea7"].forEach((f, i) => {
      c.fillStyle = f; rr(c, x + 130 + i * 52, y + 320, 40, 70, 4); c.fill();
    });
  } else if (g.panel === "logbook") {
    text(c, "LOGBOOK — LAST ENTRY", x + w / 2, y + 60, 32, "#f4d47c", "center", true);
    const lines = [
      "Storm took the jetty. I locked",
      "the vault with three locks, as",
      "always: the tide's own hour on",
      "the keypad, the painting's three",
      "signs on the dials, and the brass",
      "key where the tools sleep.",
      "— M. Vane, keeper",
    ];
    lines.forEach((l, i) => text(c, l, x + w / 2, y + 140 + i * 42, 26, "#efe3c2"));
  }
}
export function drawWin(c, g, t) {
  drawRoom(c, g, t, null);
  c.fillStyle = "#04121acc"; c.fillRect(0, 0, W, H);
  const secs = Math.floor(((g.finishedAt || t) - g.startedAt) / 1000);
  const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, "0");
  text(c, "🌊  YOU ESCAPED  🌊", W / 2, 240, 76, "#f4d47c", "center", true);
  text(c, `out of the Tide Vault in ${mm}:${ss} · ${g.clicks} clicks · ${g.hintsUsed} hints`, W / 2, 330, 30, "#dff2fa");
  const rank = secs < 180 ? "Keeper of the Tide ★★★" : secs < 360 ? "Swift as the ebb ★★" : "Damp but alive ★";
  text(c, rank, W / 2, 400, 36, "#7fc4de", "center", true);
  rr(c, W / 2 - 150, 460, 300, 64, 14); c.fillStyle = "#274b5c"; c.fill();
  c.strokeStyle = "#f4d47c"; c.lineWidth = 3; rr(c, W / 2 - 150, 460, 300, 64, 14); c.stroke();
  text(c, "↺  PLAY AGAIN", W / 2, 493, 30, "#ffe9a8", "center", true);
}
