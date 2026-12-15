// Twin Lanterns — eight hand-coded scenes. Each painter draws the same rich
// picture twice; when `alt` is true it flips exactly the listed differences,
// so the two panels are near-identical by construction. Panel space: 560x420.
'use strict';

const PW = 560, PH = 420;

function rect(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function circ(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function ell(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
function tri(g, x1, y1, x2, y2, x3, y3, c) {
  g.fillStyle = c; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.closePath(); g.fill();
}
function line(g, x1, y1, x2, y2, c, w) {
  g.strokeStyle = c; g.lineWidth = w || 3; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}
function skyGrad(g, top, mid, bot, h) {
  const gr = g.createLinearGradient(0, 0, 0, h || PH);
  gr.addColorStop(0, top); gr.addColorStop(0.6, mid); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, PW, h || PH);
}
function cloud(g, x, y, s, c) {
  ell(g, x, y, 34 * s, 15 * s, c); ell(g, x - 24 * s, y + 5 * s, 24 * s, 11 * s, c);
  ell(g, x + 26 * s, y + 5 * s, 26 * s, 12 * s, c); ell(g, x + 2 * s, y - 9 * s, 24 * s, 13 * s, c);
}
function pine(g, x, y, s, c) {
  rect(g, x - 3 * s, y - 14 * s, 6 * s, 16 * s, '#6b4a2f');
  tri(g, x - 22 * s, y - 10 * s, x + 22 * s, y - 10 * s, x, y - 52 * s, c);
  tri(g, x - 17 * s, y - 34 * s, x + 17 * s, y - 34 * s, x, y - 70 * s, c);
  tri(g, x - 12 * s, y - 54 * s, x + 12 * s, y - 54 * s, x, y - 86 * s, c);
}
function roundTree(g, x, y, s, leaf) {
  rect(g, x - 4 * s, y - 34 * s, 8 * s, 36 * s, '#7a5230');
  circ(g, x, y - 58 * s, 30 * s, leaf); circ(g, x - 24 * s, y - 42 * s, 20 * s, leaf);
  circ(g, x + 24 * s, y - 42 * s, 20 * s, leaf);
}
function house(g, x, y, w, h, wall, roof) {
  rect(g, x, y - h, w, h, wall);
  tri(g, x - 8, y - h, x + w + 8, y - h, x + w / 2, y - h - w * 0.42, roof);
  rect(g, x + w / 2 - 9, y - 34, 18, 34, '#5d4028');
  circ(g, x + w / 2 + 5, y - 17, 2.4, '#ffd23e');
}
function win(g, x, y, lit) {
  rect(g, x, y, 18, 22, lit ? '#ffe08a' : '#33415e');
  line(g, x + 9, y, x + 9, y + 22, '#5d4028', 2); line(g, x, y + 11, x + 18, y + 11, '#5d4028', 2);
  g.strokeStyle = '#5d4028'; g.lineWidth = 2.5; g.strokeRect(x, y, 18, 22);
}
function bird(g, x, y, s, c) {
  g.strokeStyle = c; g.lineWidth = 2.6 * s; g.lineCap = 'round';
  g.beginPath(); g.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95); g.stroke();
  g.beginPath(); g.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85); g.stroke();
}
function star(g, x, y, r, c) {
  g.fillStyle = c; g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? g.lineTo(px, py) : g.moveTo(px, py);
  }
  g.closePath(); g.fill();
}
function lantern(g, x, y, s, c) {
  line(g, x, y - 26 * s, x, y - 12 * s, '#3a2c1c', 2);
  ell(g, x, y, 13 * s, 16 * s, c);
  ell(g, x, y, 6 * s, 15 * s, 'rgba(255,255,255,.28)');
  rect(g, x - 6 * s, y - 18 * s, 12 * s, 4 * s, '#8a5a1e');
  rect(g, x - 6 * s, y + 14 * s, 12 * s, 4 * s, '#8a5a1e');
  line(g, x, y + 18 * s, x, y + 30 * s, '#d94f30', 2.5);
}
function flower(g, x, y, s, petal) {
  line(g, x, y, x, y - 12 * s, '#3e7d3a', 2.5);
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5 - Math.PI / 2;
    circ(g, x + Math.cos(a) * 6 * s, y - 14 * s + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  circ(g, x, y - 14 * s, 4 * s, '#ffd23e');
}

// ---------------------------------------------------------------- Level 1
function paintHarbor(g, alt) {
  skyGrad(g, '#7ec8e3', '#cdeffd', '#ffe9c4', 300);
  circ(g, 88, 78, alt ? 24 : 34, '#ffd23e');           // diff: sun shrinks
  circ(g, 88, 78, alt ? 34 : 46, 'rgba(255,210,62,.25)');
  cloud(g, 230, 62, 1, '#ffffff'); cloud(g, 430, 44, 0.8, '#ffffff');
  cloud(g, 340, 105, 0.65, 'rgba(255,255,255,.85)');
  bird(g, 300, 130, 1, '#33506e'); bird(g, 355, 112, 0.8, '#33506e');
  if (!alt) bird(g, 468, 96, 1.1, '#33506e');           // diff: gull gone
  // sea
  rect(g, 0, 292, PW, 128, '#2e7fb8');
  for (let i = 0; i < 26; i++) {
    const x = (i * 67) % 540 + 8, y = 306 + (i * 29) % 100;
    line(g, x, y, x + 22, y, 'rgba(255,255,255,.4)', 2.5);
  }
  ell(g, 88, 330, 30, 7, 'rgba(255,210,62,.55)');
  // lighthouse on rocks
  ell(g, 492, 300, 58, 20, '#6e7b8c'); ell(g, 462, 308, 34, 14, '#59677a');
  rect(g, 476, 168, 32, 126, '#f4f1e8');
  rect(g, 476, 196, 32, 22, '#e05252'); rect(g, 476, 240, 32, 22, '#e05252');
  rect(g, 470, 152, 44, 18, '#33415e');
  circ(g, 492, 161, 7, alt ? '#8fa0b8' : '#ffe08a');   // diff: lamp dark
  if (!alt) tri(g, 492, 161, 380, 130, 380, 196, 'rgba(255,224,138,.30)');
  tri(g, 466, 152, 518, 152, 492, 126, '#e05252');
  // sailboat
  line(g, 196, 196, 196, 306, '#6b4a2f', 5);
  tri(g, 202, 204, 202, 292, 262, 292, alt ? '#2ea8a0' : '#e05252'); // diff: sail color
  tri(g, 190, 214, 190, 292, 140, 292, '#fff6e0');
  if (!alt) tri(g, 196, 196, 224, 204, 196, 212, '#ffd23e');         // diff: pennant gone
  tri(g, 128, 306, 276, 306, 248, 334, '#8a5a33'); rect(g, 128, 300, 148, 10, '#a06a3c');
  circ(g, 196, 318, 6, '#f4f1e8'); circ(g, 222, 318, 6, '#f4f1e8');
  // dock + crates + house
  rect(g, 0, 356, 400, 14, '#8a5a33');
  for (let x = 16; x < 400; x += 48) rect(g, x, 370, 10, 50, '#6e4525');
  rect(g, 306, 322, 34, 34, '#c98d4e'); g.strokeStyle = '#8a5a33'; g.lineWidth = 3; g.strokeRect(306, 322, 34, 34);
  line(g, 306, 322, 340, 356, '#8a5a33', 3);
  if (!alt) { rect(g, 344, 330, 28, 26, '#b87f42'); g.strokeRect(344, 330, 28, 26); } // diff: crate gone
  house(g, 26, 356, 92, 76, '#fdf3d8', '#c65b39');
  win(g, 40, 302, true); win(g, 84, 302, !alt);        // diff: window dark
  lantern(g, 392, 316, 0.9, '#ff8a5c');
  line(g, 392, 356, 392, 292, '#5d4028', 5);
  circ(g, 452, 352, 13, '#e05252'); rect(g, 439, 346, 26, 6, '#f4f1e8'); // buoy
  line(g, 452, 339, 452, 352, '#33415e', 3);
}

// ---------------------------------------------------------------- Level 2
function paintKitchen(g, alt) {
  rect(g, 0, 0, PW, 300, '#f7e3c3'); rect(g, 0, 300, PW, 120, '#c98d5e');
  for (let x = 0; x < PW; x += 70) line(g, x, 300, x - 30, 420, 'rgba(120,72,32,.35)', 3);
  // window with curtains + view
  rect(g, 356, 42, 150, 150, '#aee3f5'); g.strokeStyle = '#8a5a33'; g.lineWidth = 6; g.strokeRect(356, 42, 150, 150);
  circ(g, 462, 82, 20, '#ffd23e'); cloud(g, 404, 84, 0.55, '#ffffff');
  ell(g, 430, 192, 90, 26, '#7fbf6a'); pine(g, 388, 196, 0.55, '#3e7d3a'); pine(g, 486, 196, 0.45, '#35703a');
  line(g, 431, 42, 431, 192, '#8a5a33', 5); line(g, 356, 117, 506, 117, '#8a5a33', 5);
  tri(g, 356, 42, 392, 42, 356, 150, alt ? '#5b8dd9' : '#e05252');   // diff: curtain color
  tri(g, 506, 42, 470, 42, 506, 150, alt ? '#5b8dd9' : '#e05252');
  if (!alt) { rect(g, 448, 168, 16, 20, '#c65b39'); flower(g, 456, 168, 0.9, '#ff8fb3'); } // diff: sill plant gone
  // wall clock
  circ(g, 120, 92, 44, '#fffaf0'); g.strokeStyle = '#8a5a33'; g.lineWidth = 6;
  g.beginPath(); g.arc(120, 92, 44, 0, 7); g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(g, 120 + Math.cos(a) * 34, 92 + Math.sin(a) * 34, 120 + Math.cos(a) * 40, 92 + Math.sin(a) * 40, '#8a5a33', 3);
  }
  line(g, 120, 92, 120, 62, '#33415e', 5);
  line(g, 120, 92, alt ? 96 : 146, alt ? 112 : 106, '#e05252', 5);  // diff: clock hands
  circ(g, 120, 92, 5, '#33415e');
  // shelf with jars
  rect(g, 196, 150, 130, 10, '#8a5a33');
  const jarCols = ['#e05252', '#ffb340', '#7fbf6a', '#5b8dd9'];
  jarCols.forEach((c, i) => {
    if (alt && i === 2) return;                                       // diff: jar gone
    rect(g, 206 + i * 32, 116, 24, 34, c); rect(g, 210 + i * 32, 108, 16, 9, '#6e4525');
    ell(g, 218 + i * 32, 130, 6, 9, 'rgba(255,255,255,.35)');
  });
  // stove + kettle
  rect(g, 40, 238, 150, 112, '#e8e4da'); rect(g, 40, 238, 150, 16, '#33415e');
  circ(g, 78, 246, 13, '#22293d'); circ(g, 140, 246, 13, '#22293d');
  rect(g, 58, 272, 114, 58, '#33415e'); rect(g, 66, 280, 98, 42, '#1c2438');
  if (!alt) ell(g, 115, 306, 26, 13, '#ffb340');                      // diff: oven glow gone
  ell(g, 140, 228, 24, 17, '#c0c8d4'); tri(g, 160, 224, 180, 210, 162, 238, '#9aa6b8');
  g.strokeStyle = '#5d6a7d'; g.lineWidth = 5; g.beginPath(); g.arc(140, 216, 15, Math.PI, 0); g.stroke();
  // table, fruit bowl, chairs, cat
  rect(g, 250, 292, 230, 14, '#a06a3c'); rect(g, 268, 306, 12, 78, '#8a5a33'); rect(g, 450, 306, 12, 78, '#8a5a33');
  ell(g, 365, 288, 52, 14, '#5b8dd9');
  circ(g, 336, 272, 15, '#e05252'); circ(g, 364, 264, 15, '#ffb340'); circ(g, 392, 272, 15, '#7fbf6a');
  if (!alt) circ(g, 350, 252, 13, '#ff8a5c');                         // diff: orange gone
  line(g, 364, 250, 370, 238, '#3e7d3a', 3);
  rect(g, 216, 300, 12, 84, '#8a5a33'); rect(g, 204, 296, 40, 10, '#a06a3c'); rect(g, 204, 262, 10, 40, '#a06a3c');
  rect(g, 496, 300, 12, 84, '#8a5a33'); rect(g, 486, 296, 40, 10, '#a06a3c'); rect(g, 516, 262, 10, 40, '#a06a3c');
  // cat on rug
  ell(g, 150, 392, 86, 18, alt ? '#5b8dd9' : '#c65b39');              // diff: rug color
  ell(g, 150, 392, 58, 12, 'rgba(255,255,255,.25)');
  ell(g, 150, 378, 34, 15, '#f2a65a'); circ(g, 182, 368, 15, '#f2a65a');
  tri(g, 172, 358, 176, 344, 184, 356, '#f2a65a'); tri(g, 184, 356, 192, 344, 194, 360, '#f2a65a');
  circ(g, 186, 366, 2.6, '#33415e');
  g.strokeStyle = '#f2a65a'; g.lineWidth = 7; g.beginPath(); g.arc(112, 372, 16, 0.4, 2.4); g.stroke();
  // pendant lamp
  line(g, 300, 0, 300, 44, '#5d4028', 3);
  tri(g, 268, 78, 332, 78, 312, 44, '#2ea8a0'); tri(g, 268, 78, 332, 78, 288, 44, '#2ea8a0');
  circ(g, 300, 84, alt ? 0.1 : 9, '#ffe08a');                         // diff: bulb out
  if (!alt) circ(g, 300, 84, 26, 'rgba(255,224,138,.3)');
}

// ---------------------------------------------------------------- Level 3
function paintForest(g, alt) {
  skyGrad(g, '#2c4a7c', '#7fb2d9', '#ffe0b3', 280);
  circ(g, 478, 66, 26, '#fff3c4'); circ(g, 466, 58, 22, '#5d84b8');   // crescent moon
  [[60, 50], [150, 34], [250, 66], [350, 40], [420, 110], [90, 120], [520, 130]].forEach(([x, y]) => star(g, x, y, 5, '#fff8dc'));
  if (!alt) star(g, 310, 120, 7, '#ffe08a');                          // diff: bright star gone
  tri(g, -20, 280, 170, 130, 330, 280, '#3d5a80'); tri(g, 220, 280, 400, 150, 580, 280, '#33506e');
  tri(g, 138, 168, 170, 130, 202, 168, '#f4f8ff'); tri(g, 372, 182, 400, 150, 428, 182, '#f4f8ff');
  rect(g, 0, 272, PW, 148, '#2f5d3a');
  ell(g, 280, 420, 340, 60, '#38693f');
  pine(g, 44, 330, 1.5, '#1e4630'); pine(g, 516, 336, 1.6, '#1e4630');
  pine(g, 110, 306, 1.0, '#26563a'); pine(g, 452, 302, 1.0, '#26563a');
  roundTree(g, 160, 318, 0.9, '#3e7d4a');
  // tent
  tri(g, 196, 372, 316, 372, 256, 268, alt ? '#5b8dd9' : '#e07b39'); // diff: tent color
  tri(g, 232, 372, 280, 372, 256, 306, '#7a3f16');
  tri(g, 256, 268, 256, 306, 280, 372, 'rgba(255,255,255,.16)');
  line(g, 196, 372, 168, 388, '#d8c9a3', 2.5); line(g, 316, 372, 344, 388, '#d8c9a3', 2.5);
  if (!alt) tri(g, 256, 268, 282, 276, 256, 286, '#e05252');          // diff: tent flag gone
  // campfire
  ell(g, 392, 388, 46, 13, '#5d6a7d');
  line(g, 362, 388, 422, 380, '#6b4a2f', 8); line(g, 364, 380, 420, 390, '#7a5230', 8);
  tri(g, 372, 384, 412, 384, 392, 330, '#ff8a3c');
  tri(g, 380, 384, 404, 384, 392, 348, '#ffd23e');
  circ(g, 392, 372, 30, 'rgba(255,150,60,.22)');
  if (!alt) { circ(g, 380, 322, 4, '#ffb340'); circ(g, 404, 308, 3, '#ffb340'); } // diff: sparks gone
  // logs + marshmallow sticks, backpack, lantern
  rect(g, 330, 396, 74, 14, '#8a5a33'); circ(g, 404, 403, 7, '#c98d4e');
  rect(g, 448, 392, 66, 13, '#8a5a33'); circ(g, 448, 398, 6.5, '#c98d4e');
  rect(g, 128, 356, 36, 44, alt ? '#7fbf6a' : '#c65b39');             // diff: backpack color
  rect(g, 136, 344, 20, 16, '#33415e'); rect(g, 136, 374, 20, 18, 'rgba(0,0,0,.22)');
  lantern(g, 472, 348, 1.0, '#ffd23e'); line(g, 472, 388, 472, 318, '#5d4028', 4);
  // owl on branch
  line(g, 96, 232, 168, 222, '#6b4a2f', 7);
  ell(g, 132, 204, 17, 21, '#8a6a4a'); circ(g, 125, 196, 7, '#fff6e0'); circ(g, 139, 196, 7, '#fff6e0');
  circ(g, 125, 196, 3, '#22293d'); if (!alt) circ(g, 139, 196, 3, '#22293d'); // diff: owl winks
  tri(g, 128, 204, 136, 204, 132, 210, '#ffb340');
  // mushrooms + fireflies + path stones
  [[70, 398], [210, 402], [500, 404]].forEach(([x, y], mi) => {
    rect(g, x - 4, y - 12, 8, 12, '#fff6e0');
    ell(g, x, y - 13, 14, 9, alt && mi === 1 ? '#7a5fd0' : '#e05252'); // diff: mushroom color
    circ(g, x - 5, y - 16, 2.4, '#fff'); circ(g, x + 5, y - 13, 2, '#fff');
  });
  if (!alt) circ(g, 300, 404, 9, '#9aa6b8');                          // diff: stepping stone gone
  circ(g, 252, 410, 8, '#8fa0b8'); circ(g, 348, 412, 8, '#8fa0b8');
  [[180, 180], [430, 210], [90, 290], [500, 260]].forEach(([x, y]) => circ(g, x, y, 3.4, '#ffe98a'));
}

// ---------------------------------------------------------------- Level 4
function paintMarket(g, alt) {
  skyGrad(g, '#1d2450', '#4a3a78', '#8a4a6e', 300);
  circ(g, 66, 58, 24, '#fff3c4'); circ(g, 56, 50, 20, '#3a3266');
  [[150, 40], [260, 30], [380, 52], [480, 36], [320, 84]].forEach(([x, y]) => star(g, x, y, 4.5, '#fff8dc'));
  rect(g, 0, 330, PW, 90, '#3a2c4e');
  for (let x = 0; x < PW; x += 56) ell(g, x + 28, 356 + (x % 112 ? 26 : 0), 26, 9, 'rgba(255,255,255,.07)');
  // string lights
  const bulbCols = ['#ffd23e', '#ff8fb3', '#7fe3d0', '#ffb340'];
  for (let s = 0; s < 2; s++) {
    g.strokeStyle = 'rgba(20,16,40,.8)'; g.lineWidth = 2.5; g.beginPath();
    g.moveTo(-6, 66 + s * 52);
    g.quadraticCurveTo(280, 128 + s * 52, 566, 60 + s * 52); g.stroke();
    for (let i = 0; i < 11; i++) {
      const t = i / 10, x = -6 + t * 572;
      const y = (1 - t) * (1 - t) * (66 + s * 52) + 2 * (1 - t) * t * (128 + s * 52) + t * t * (60 + s * 52);
      if (alt && s === 0 && i === 5) continue;                        // diff: bulb missing
      circ(g, x, y + 8, 6, bulbCols[(i + s) % 4]);
      circ(g, x, y + 8, 11, 'rgba(255,220,140,.18)');
    }
  }
  // stalls
  function stall(x, awnA, awnB, goods) {
    rect(g, x, 236, 150, 104, '#6e4525'); rect(g, x - 6, 228, 162, 14, '#8a5a33');
    for (let i = 0; i < 6; i++) rect(g, x - 14 + i * 30, 168, 30, 42, i % 2 ? awnA : awnB);
    tri(g, x - 14, 210, x + 166, 210, x + 76, 168, 'rgba(0,0,0,0)');
    for (let i = 0; i < 6; i++) ell(g, x + 1 + i * 30, 212, 15, 8, i % 2 ? awnA : awnB);
    line(g, x + 4, 210, x + 4, 340, '#5d4028', 6); line(g, x + 146, 210, x + 146, 340, '#5d4028', 6);
    goods(x);
  }
  stall(28, '#e05252', '#fff6e0', (x) => {                              // fruit stall
    rect(g, x + 12, 262, 56, 34, '#c98d4e'); rect(g, x + 82, 262, 56, 34, '#c98d4e');
    for (let i = 0; i < 6; i++) circ(g, x + 24 + (i % 3) * 18, 258 - Math.floor(i / 3) * 13, 9, '#ff8a3c');
    for (let i = 0; i < 6; i++) circ(g, x + 94 + (i % 3) * 18, 258 - Math.floor(i / 3) * 13, 9, alt && i === 4 ? '#7fbf6a' : '#e05252'); // diff: apple green
    ell(g, x + 75, 316, 34, 12, '#7a3f16');
    for (let i = 0; i < 5; i++) circ(g, x + 52 + i * 12, 308, 7, '#ffd23e');
  });
  stall(208, '#2ea8a0', '#fff6e0', (x) => {                             // lantern stall
    lantern(g, x + 34, 262, 1.0, '#ff8a5c'); lantern(g, x + 76, 256, 1.1, '#ffd23e');
    if (!alt) lantern(g, x + 118, 262, 1.0, '#ff8fb3');                 // diff: lantern gone
    rect(g, x + 16, 308, 118, 10, '#8a5a33');
    lantern(g, x + 40, 330, 0.75, '#7fe3d0'); lantern(g, x + 84, 330, 0.75, '#ffb340'); lantern(g, x + 122, 330, 0.75, '#ff8a5c');
  });
  stall(388, '#7a5fd0', '#ffe9f4', (x) => {                             // toy stall
    circ(g, x + 36, 262, 17, '#e05252'); ell(g, x + 30, 254, 6, 4, 'rgba(255,255,255,.6)');
    circ(g, x + 78, 262, 17, alt ? '#ffd23e' : '#5b8dd9');              // diff: ball color
    circ(g, x + 118, 262, 17, '#7fbf6a');
    // teddy
    circ(g, x + 48, 312, 13, '#c98d5e'); circ(g, x + 38, 300, 6, '#c98d5e'); circ(g, x + 58, 300, 6, '#c98d5e');
    ell(g, x + 48, 332, 14, 12, '#c98d5e'); circ(g, x + 44, 310, 2.2, '#22293d'); circ(g, x + 52, 310, 2.2, '#22293d');
    if (!alt) { rect(g, x + 92, 306, 34, 26, '#ffb340'); tri(g, x + 92, 306, x + 126, 306, x + 109, 288, '#e05252'); } // diff: gift gone
  });
  ell(g, 300, 404, 74, 14, '#7a2c4e'); ell(g, 300, 404, 50, 9, '#9a3a63');
  ell(g, 300, 386, 26, 10, '#f2e2c4'); rect(g, 274, 386, 52, 22, alt ? '#2ea8a0' : '#c65b39'); // diff: drum color
  line(g, 274, 386, 300, 408, '#f2e2c4', 2.5); line(g, 326, 386, 300, 408, '#f2e2c4', 2.5);
  // cat + sign + moon lantern pole
  ell(g, 196, 392, 22, 11, '#33415e'); circ(g, 216, 384, 10, '#33415e');
  tri(g, 209, 378, 212, 368, 217, 377, '#33415e'); tri(g, 217, 377, 222, 368, 224, 379, '#33415e');
  circ(g, 219, 383, 2, '#ffd23e');
  rect(g, 512, 128, 8, 130, '#5d4028');
  rect(g, 478, 108, 76, 30, '#8a5a33');
  g.fillStyle = '#ffe9bd'; g.font = 'bold 17px sans-serif'; g.textAlign = 'center';
  g.fillText(alt ? 'FAIR' : 'NIGHT', 516, 129);                        // diff: sign text
  if (!alt) lantern(g, 516, 168, 0.9, '#ff5d73');                       // diff: pole lantern gone
  circ(g, 92, 384, 12, '#c98d4e'); rect(g, 80, 384, 24, 26, '#a06a3c'); // barrel
  line(g, 80, 394, 104, 394, '#6e4525', 3);
}

// ---------------------------------------------------------------- Level 5
function paintSnow(g, alt) {
  skyGrad(g, '#8fb6d9', '#cfe4f5', '#f4f9ff', 300);
  circ(g, 492, 62, 26, '#fff3c4');
  cloud(g, 140, 58, 1, '#ffffff'); cloud(g, 330, 40, 0.8, '#ffffff');
  tri(g, -30, 300, 150, 150, 320, 300, '#b9d2e8'); tri(g, 240, 300, 420, 170, 590, 300, '#a8c6e2');
  tri(g, 116, 186, 150, 150, 184, 186, '#ffffff'); tri(g, 392, 200, 420, 170, 448, 200, '#ffffff');
  rect(g, 0, 292, PW, 128, '#f7fbff');
  ell(g, 140, 420, 260, 46, '#e8f2fc'); ell(g, 450, 424, 240, 40, '#eef6fe');
  // cabins
  function cabin(x, y, w, h, wall, roofC, litWin) {
    rect(g, x, y - h, w, h, wall);
    tri(g, x - 10, y - h, x + w + 10, y - h, x + w / 2, y - h - 40, roofC);
    tri(g, x - 10, y - h, x + w + 10, y - h, x + w / 2, y - h - 40, 'rgba(255,255,255,0)');
    ell(g, x + w / 2, y - h - 34, w * 0.34, 10, '#ffffff');
    rect(g, x + w / 2 - 10, y - 38, 20, 38, '#5d4028');
    win(g, x + 12, y - h + 18, litWin); win(g, x + w - 30, y - h + 18, true);
  }
  cabin(36, 356, 118, 84, '#a06a3c', '#7a3f16', !alt);                 // diff: window dark
  cabin(398, 360, 124, 92, '#8a5a33', '#5d4028', true);
  // chimney smoke
  rect(g, 452, 206, 18, 34, '#8a8f9a');
  circ(g, 461, 192, 10, 'rgba(255,255,255,.85)'); circ(g, 472, 172, 13, 'rgba(255,255,255,.7)');
  if (!alt) circ(g, 488, 148, 16, 'rgba(255,255,255,.55)');           // diff: smoke puff gone
  rect(g, 96, 222, 16, 30, '#8a8f9a'); circ(g, 104, 208, 9, 'rgba(255,255,255,.8)');
  // snowman
  circ(g, 268, 372, 34, '#ffffff'); circ(g, 268, 322, 24, '#ffffff'); circ(g, 268, 286, 17, '#ffffff');
  circ(g, 262, 282, 2.6, '#22293d'); circ(g, 274, 282, 2.6, '#22293d');
  tri(g, 268, 288, 268, 294, alt ? 258 : 292, 291, '#ff8a3c');         // diff: carrot flips
  rect(g, 248, 262, 40, 7, '#33415e'); rect(g, 256, 236, 24, 28, '#33415e');
  rect(g, 250, 300, 36, 11, alt ? '#2ea8a0' : '#e05252');              // diff: scarf color
  line(g, 238, 330, 202, 306, '#6b4a2f', 5); line(g, 298, 330, 334, 310, '#6b4a2f', 5);
  circ(g, 268, 322, 3.4, '#33415e'); circ(g, 268, 340, 3.4, '#33415e');
  if (!alt) circ(g, 268, 358, 3.4, '#33415e');                         // diff: button gone
  // pines with snow
  [[196, 352, 1.2], [352, 348, 1.3], [520, 380, 1.1], [20, 396, 1.0]].forEach(([x, y, s]) => {
    pine(g, x, y, s, '#2c5d46');
    ell(g, x, y - 84 * s, 10 * s, 5 * s, '#ffffff'); ell(g, x - 8 * s, y - 46 * s, 12 * s, 5 * s, 'rgba(255,255,255,.85)');
  });
  // sled + gifts + lantern post
  line(g, 120, 398, 196, 398, '#c65b39', 6); line(g, 132, 398, 126, 386, '#8a5a33', 5);
  line(g, 184, 398, 190, 386, '#8a5a33', 5); rect(g, 124, 378, 68, 9, '#a06a3c');
  if (!alt) { rect(g, 140, 352, 30, 26, '#5b8dd9'); rect(g, 152, 352, 6, 26, '#ffd23e'); } // diff: gift gone
  rect(g, 356, 384, 26, 22, '#e05252'); rect(g, 366, 384, 6, 22, '#fff6e0');
  lantern(g, 392, 330, 0.95, alt ? '#7fe3d0' : '#ffb340'); // diff: lantern color
  line(g, 392, 392, 392, 300, '#5d4028', 5);
  // falling snow + footprints
  for (let i = 0; i < 40; i++) circ(g, (i * 83) % 556 + 2, (i * 47) % 400 + 6, 2.6, 'rgba(255,255,255,.9)');
  [[300, 402], [322, 410], [346, 402]].forEach(([x, y]) => ell(g, x, y, 8, 4, '#d4e6f5'));
  if (!alt) bird(g, 330, 92, 0.9, '#4a6a8c');                          // diff: bird gone
  if (!alt) star(g, 352, 232, 11, '#ffd23e');                          // diff: pine star gone
}

// ---------------------------------------------------------------- Level 6
function paintDesert(g, alt) {
  skyGrad(g, '#f7b267', '#fcd9a8', '#fff0d6', 290);
  circ(g, 96, 84, 38, '#ffdf6b'); circ(g, 96, 84, 54, 'rgba(255,200,80,.3)');
  cloud(g, 300, 66, 0.9, 'rgba(255,244,220,.95)'); cloud(g, 470, 110, 0.7, 'rgba(255,244,220,.9)');
  if (!alt) bird(g, 410, 62, 1, '#8a5a33');                            // diff: bird gone
  bird(g, 452, 84, 0.8, '#8a5a33');
  // dunes
  ell(g, 90, 360, 300, 110, '#eec27f'); ell(g, 480, 380, 300, 120, '#e5b96e');
  ell(g, 280, 440, 380, 90, '#f4d194');
  g.strokeStyle = 'rgba(190,140,70,.5)'; g.lineWidth = 3;
  g.beginPath(); g.arc(150, 352, 90, 0.3, 1.6); g.stroke();
  g.beginPath(); g.arc(440, 372, 100, 0.4, 1.7); g.stroke();
  // pyramid + sphinx-ish statue
  tri(g, 330, 300, 520, 300, 425, 168, '#e0aa5e');
  tri(g, 425, 168, 520, 300, 425, 300, '#c98d4e');
  tri(g, 406, 196, 444, 196, 425, 168, alt ? '#8a5a33' : '#f7d774');   // diff: capstone color
  for (let i = 0; i < 4; i++) line(g, 356 + i * 6, 268 - i * 26, 494 - i * 6, 268 - i * 26, 'rgba(150,100,50,.45)', 2.5);
  ell(g, 300, 316, 34, 16, '#d9a55c'); circ(g, 272, 296, 15, '#d9a55c');
  tri(g, 258, 286, 286, 286, 272, 268, '#c98d4e'); rect(g, 262, 282, 20, 6, '#5b8dd9');
  // oasis pond + palms
  ell(g, 150, 368, 108, 30, '#4fc3d9'); ell(g, 150, 362, 88, 22, '#7fd8ea');
  ell(g, 118, 360, 30, 6, 'rgba(255,255,255,.55)');
  ell(g, 196, 374, 17, 7, '#3e9d6e');
  if (!alt) flower(g, 196, 376, 0.85, '#ff8fb3');                       // diff: lily flower gone
  function palm(x, y, s, lean) {
    g.strokeStyle = '#8a5a33'; g.lineWidth = 9 * s; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * 18 * s, y - 60 * s, x + lean * 34 * s, y - 104 * s); g.stroke();
    const tx = x + lean * 34 * s, ty = y - 104 * s;
    g.strokeStyle = '#3e9d4e'; g.lineWidth = 6 * s;
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.08 + i * 0.17);
      g.beginPath(); g.moveTo(tx, ty);
      g.quadraticCurveTo(tx + Math.cos(a) * 44 * s, ty - Math.sin(a) * 34 * s - 8,
        tx + Math.cos(a) * 62 * s, ty - Math.sin(a) * 20 * s + 16 * s); g.stroke();
    }
    circ(g, tx - 7 * s, ty + 8 * s, 6 * s, '#a06a3c'); circ(g, tx + 7 * s, ty + 8 * s, 6 * s, '#a06a3c');
  }
  palm(66, 366, 1.05, 1); palm(238, 372, 0.9, -1);
  if (!alt) palm(160, 344, 0.62, 1);                                   // diff: small palm gone
  // camel
  ell(g, 392, 356, 42, 22, '#d9a55c');
  ell(g, 378, 334, 17, 14, '#d9a55c'); ell(g, 408, 334, 15, 12, '#cfa055');
  g.strokeStyle = '#d9a55c'; g.lineWidth = 13; g.lineCap = 'round';
  g.beginPath(); g.moveTo(428, 348); g.quadraticCurveTo(448, 322, 452, 300); g.stroke();
  ell(g, 458, 296, 15, 9, '#d9a55c'); circ(g, 462, 293, 2.4, '#33415e');
  tri(g, 446, 288, 452, 276, 456, 290, '#cfa055');
  rect(g, 362, 368, 9, 40, '#cfa055'); rect(g, 384, 370, 9, 38, '#d9a55c');
  rect(g, 404, 370, 9, 38, '#cfa055'); rect(g, 422, 366, 9, 42, '#d9a55c');
  rect(g, 366, 322, 44, 16, alt ? '#2ea8a0' : '#c65b39');              // diff: saddle blanket
  rect(g, 366, 334, 44, 5, '#ffd23e');
  line(g, 352, 350, 340, 378, '#cfa055', 6);
  // cactus + rocks + tent + jars
  rect(g, 500, 330, 16, 58, '#3e9d4e'); ell(g, 508, 330, 8, 10, '#3e9d4e');
  rect(g, 478, 344, 10, 30, '#3e9d4e'); rect(g, 478, 368, 24, 9, '#3e9d4e');
  rect(g, 528, 338, 10, 26, '#357a42'); rect(g, 516, 358, 22, 9, '#357a42');
  if (!alt) flower(g, 508, 330, 0.9, '#ff8fb3');                        // diff: cactus flower gone
  ell(g, 44, 410, 26, 12, '#c9a06a'); ell(g, 300, 414, 32, 13, '#c9a06a');
  tri(g, 36, 316, 128, 316, 82, 252, '#f2e2c4'); tri(g, 64, 316, 100, 316, 82, 276, '#8a5a33');
  line(g, 82, 252, 82, 316, 'rgba(150,100,50,.6)', 2.5);
  if (!alt) tri(g, 82, 252, 106, 259, 82, 267, '#e05252');             // diff: tent flag gone
  ell(g, 140, 322, 12, 16, '#c65b39'); rect(g, 134, 302, 12, 8, '#a04a2c');
  if (!alt) ell(g, 168, 328, 10, 13, '#5b8dd9');                       // diff: blue jar gone
  // sun-bleached bones + scorpion
  line(g, 470, 414, 512, 406, '#fff6e0', 6); circ(g, 468, 414, 6, '#fff6e0'); circ(g, 514, 405, 6, '#fff6e0');
  ell(g, 250, 406, 13, 7, '#8a5a33');
  g.strokeStyle = '#8a5a33'; g.lineWidth = 4; g.beginPath(); g.arc(266, 398, 10, -0.4, 2.2); g.stroke();
  if (!alt) circ(g, 272, 390, 4.5, '#c65b39');                         // diff: scorpion sting gone
}

// ---------------------------------------------------------------- Level 7
function paintReef(g, alt) {
  skyGrad(g, '#7fd8ea', '#3aa7c9', '#1668a0', PH);
  for (let i = 0; i < 5; i++) tri(g, 40 + i * 110, 0, 90 + i * 110, 0, 30 + i * 110, 300, 'rgba(255,255,240,.13)');
  ell(g, 280, 436, 360, 62, '#f2dfae');
  ell(g, 90, 420, 120, 30, '#e8d096'); ell(g, 470, 424, 130, 32, '#e8d096');
  // corals
  function coral(x, y, s, c) {
    g.strokeStyle = c; g.lineWidth = 9 * s; g.lineCap = 'round';
    [[0, -52], [-24, -38], [24, -40], [-12, -64], [14, -66]].forEach(([dx, dy]) => {
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + dx * 0.4 * s, y + dy * 0.6 * s, x + dx * s, y + dy * s); g.stroke();
      circ(g, x + dx * s, y + dy * s, 6 * s, c);
    });
  }
  coral(64, 404, 1.1, '#ff7d9c'); coral(500, 408, 1.0, '#ff9d5c');
  coral(150, 414, 0.7, alt ? '#7fe3d0' : '#c39bd9');                   // diff: coral color
  ell(g, 420, 404, 30, 16, '#ff8fb3'); ell(g, 420, 398, 20, 11, '#ffb3cd');
  // seaweed
  function weed(x, y, h, c) {
    g.strokeStyle = c; g.lineWidth = 8; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y);
    g.bezierCurveTo(x - 16, y - h * 0.35, x + 16, y - h * 0.65, x - 6, y - h); g.stroke();
  }
  weed(110, 412, 110, '#2e9d6e'); weed(132, 414, 84, '#35b57e');
  weed(452, 412, 96, '#2e9d6e');
  if (!alt) weed(474, 414, 70, '#35b57e');                             // diff: seaweed gone
  // fish school
  function fish(x, y, s, c, flip) {
    ell(g, x, y, 20 * s, 11 * s, c);
    tri(g, x - flip * 18 * s, y, x - flip * 34 * s, y - 11 * s, x - flip * 34 * s, y + 11 * s, c);
    circ(g, x + flip * 11 * s, y - 3 * s, 2.8 * s, '#12304a');
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 3 * s;
    g.beginPath(); g.arc(x + flip * 4 * s, y, 8 * s, -1.1, 1.1, flip < 0); g.stroke();
  }
  fish(150, 120, 1.15, '#ffb340', 1); fish(216, 92, 0.9, '#ff8a5c', 1);
  fish(120, 176, 0.85, '#ffd23e', 1);
  if (!alt) fish(268, 140, 0.8, '#ff7d9c', 1);                         // diff: pink fish gone
  fish(430, 110, 1.3, alt ? '#c39bd9' : '#5b8dd9', -1);                // diff: big fish color
  fish(368, 168, 0.8, '#7fe3d0', -1); fish(478, 186, 0.7, '#ffb340', -1);
  // turtle
  ell(g, 300, 272, 52, 34, '#3e9d6e'); ell(g, 300, 266, 42, 26, '#57b57e');
  ell(g, 300, 266, 20, 14, '#2e7d55'); ell(g, 272, 256, 12, 9, '#2e7d55'); ell(g, 328, 256, 12, 9, '#2e7d55');
  circ(g, 362, 258, 14, '#7fc98f'); circ(g, 366, 254, 2.6, '#12304a');
  ell(g, 258, 300, 18, 9, '#7fc98f'); ell(g, 342, 302, 18, 9, '#7fc98f');
  if (!alt) ell(g, 246, 252, 15, 8, '#7fc98f');                        // diff: flipper gone
  // octopus
  ell(g, 196, 330, 30, 26, '#b07fd9');
  for (let i = 0; i < 5; i++) {
    g.strokeStyle = '#b07fd9'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(174 + i * 11, 350);
    g.quadraticCurveTo(168 + i * 13, 372, 178 + i * 11, 384); g.stroke();
  }
  circ(g, 186, 326, 4, '#2c1a4a'); circ(g, 206, 326, 4, '#2c1a4a');
  g.strokeStyle = '#2c1a4a'; g.lineWidth = 2.5;
  g.beginPath(); g.arc(196, 334, alt ? 7 : 5, alt ? Math.PI * 1.1 : 0.2, alt ? Math.PI * 1.9 : Math.PI - 0.2); g.stroke(); // diff: smile flips
  circ(g, 176, 336, 5, 'rgba(255,143,179,.7)'); circ(g, 216, 336, 5, 'rgba(255,143,179,.7)');
  // treasure chest + starfish + shells + bubbles
  rect(g, 316, 368, 74, 40, '#8a5a33'); ell(g, 353, 368, 37, 16, '#a06a3c');
  rect(g, 346, 352, 14, 56, '#ffd23e'); rect(g, 316, 384, 74, 8, '#6e4525');
  circ(g, 353, 388, 7, '#ffb340');
  if (!alt) { circ(g, 330, 356, 8, '#ffd23e'); circ(g, 376, 356, 8, '#ffd23e'); } // diff: coins gone
  star(g, 96, 386, 17, '#ff9d5c'); circ(g, 96, 386, 3.4, '#c65b39');
  if (!alt) star(g, 262, 396, 13, '#ff7d9c');                          // diff: starfish gone
  ell(g, 452, 382, 15, 10, '#ffe9f4'); ell(g, 452, 380, 9, 6, '#ffc7dd');
  [[240, 210], [252, 182], [238, 152], [420, 230], [432, 202]].forEach(([x, y], i) => {
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.2;
    g.beginPath(); g.arc(x, y, 5 + i, 0, 7); g.stroke();
  });
  if (!alt) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(446, 172, 7, 0, 7); g.stroke(); } // diff: bubble gone
  // jellyfish
  ell(g, 512, 84, 24, 18, 'rgba(255,179,205,.85)');
  g.strokeStyle = 'rgba(255,143,179,.8)'; g.lineWidth = 4; g.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    g.beginPath(); g.moveTo(496 + i * 11, 98);
    g.quadraticCurveTo(490 + i * 12, 122, 498 + i * 11, 142); g.stroke();
  }
  circ(g, 504, 80, 2.6, '#7a2c4e'); circ(g, 520, 80, 2.6, '#7a2c4e');
  if (!alt) { tri(g, 512, 60, 496, 50, 498, 68, '#e05252'); tri(g, 512, 60, 528, 50, 526, 68, '#e05252'); circ(g, 512, 60, 4.5, '#ffd23e'); } // diff: jellyfish bow gone
}

// ---------------------------------------------------------------- Level 8
function paintRooftop(g, alt) {
  skyGrad(g, '#ffb37a', '#ffd9a8', '#fff0d6', 260);
  circ(g, 470, 74, 32, '#ffdf6b'); circ(g, 470, 74, 46, 'rgba(255,190,90,.3)');
  cloud(g, 140, 62, 0.95, '#fff4e0'); cloud(g, 320, 44, 0.7, '#fff4e0');
  // city skyline
  const towers = [[0, 150, 62], [66, 196, 54], [124, 132, 70], [198, 178, 58], [330, 142, 66], [400, 190, 56], [500, 156, 60]];
  towers.forEach(([x, top, w], ti) => {
    rect(g, x, top, w, 300 - top, ti % 2 ? '#8a7ba8' : '#77679c');
    for (let wy = top + 14; wy < 288; wy += 24)
      for (let wx = x + 9; wx < x + w - 10; wx += 18)
        rect(g, wx, wy, 10, 13, ((wx + wy) % 3 === 0) ? '#ffe08a' : 'rgba(255,255,255,.35)');
  });
  if (!alt) { line(g, 159, 132, 159, 96, '#5d4a7a', 4); circ(g, 159, 92, 5, '#e05252'); } // diff: antenna gone
  rect(g, 256, 210, 70, 90, '#9a8ab8');                                  // water tower base block
  tri(g, 252, 176, 330, 176, 291, 140, '#7a5a3a'); rect(g, 262, 176, 58, 36, '#a06a3c');
  line(g, 270, 212, 262, 246, '#6e4525', 5); line(g, 312, 212, 320, 246, '#6e4525', 5);
  // roof deck
  rect(g, 0, 300, PW, 120, '#b87f5e');
  for (let x = 0; x < PW; x += 46) line(g, x, 300, x, 420, 'rgba(120,72,42,.4)', 3);
  rect(g, 0, 292, PW, 12, '#8a5a33');
  for (let x = 12; x < PW; x += 44) rect(g, x, 258, 7, 38, '#a06a3c');
  rect(g, 0, 254, PW, 8, '#8a5a33');
  // string lights across deck
  g.strokeStyle = 'rgba(90,58,32,.85)'; g.lineWidth = 2.5; g.beginPath();
  g.moveTo(6, 236); g.quadraticCurveTo(280, 292, 554, 230); g.stroke();
  const cols = ['#ffd23e', '#ff8fb3', '#7fe3d0'];
  for (let i = 0; i < 13; i++) {
    const t = i / 12, x = 6 + t * 548;
    const y = (1 - t) * (1 - t) * 236 + 2 * (1 - t) * t * 292 + t * t * 230;
    if (alt && i === 8) continue;                                       // diff: bulb missing
    circ(g, x, y + 8, 6, cols[i % 3]); circ(g, x, y + 8, 11, 'rgba(255,220,140,.2)');
  }
  // planters + flowers + tomato vine
  function planter(x, w, petal) {
    rect(g, x, 362, w, 40, '#c65b39'); rect(g, x - 4, 354, w + 8, 12, '#a04a2c');
    for (let i = 0; i < Math.floor(w / 26); i++) {
      ell(g, x + 16 + i * 26, 348, 15, 11, '#3e9d4e');
      flower(g, x + 16 + i * 26, 346, 0.95, petal);
    }
  }
  planter(24, 128, '#ff8fb3'); planter(408, 128, alt ? '#c39bd9' : '#ffd23e'); // diff: flower color
  // greenhouse dome
  g.fillStyle = 'rgba(190,235,245,.55)';
  g.beginPath(); g.arc(280, 368, 74, Math.PI, 0); g.closePath(); g.fill();
  g.strokeStyle = '#5d8a9c'; g.lineWidth = 4;
  g.beginPath(); g.arc(280, 368, 74, Math.PI, 0); g.stroke();
  line(g, 280, 294, 280, 368, '#5d8a9c', 3);
  g.beginPath(); g.arc(280, 368, 48, Math.PI, 0); g.stroke();
  rect(g, 200, 366, 160, 10, '#8a5a33');
  pine(g, 248, 366, 0.62, '#2e7d55'); roundTree(g, 316, 368, 0.55, '#57b57e');
  if (!alt) { circ(g, 300, 330, 7, '#e05252'); circ(g, 330, 344, 7, '#e05252'); } // diff: apples gone
  // cat + watering can + bench + birdhouse
  ell(g, 176, 398, 26, 13, '#5d6a7d'); circ(g, 200, 390, 12, '#5d6a7d');
  tri(g, 192, 382, 195, 370, 200, 381, '#5d6a7d'); tri(g, 200, 381, 206, 370, 208, 383, '#5d6a7d');
  circ(g, 203, 389, 2.2, '#ffd23e');
  g.strokeStyle = '#5d6a7d'; g.lineWidth = 6; g.beginPath(); g.arc(148, 392, 13, 0.6, 2.6); g.stroke();
  rect(g, 368, 384, 30, 24, alt ? '#e05252' : '#2ea8a0');               // diff: can color
  tri(g, 398, 388, 420, 376, 400, 402, alt ? '#e05252' : '#2ea8a0');
  g.strokeStyle = '#5d6a7d'; g.lineWidth = 4; g.beginPath(); g.arc(383, 384, 12, Math.PI, 0); g.stroke();
  rect(g, 36, 322, 92, 10, '#8a5a33'); rect(g, 36, 300, 92, 9, '#a06a3c');
  rect(g, 44, 332, 9, 34, '#6e4525'); rect(g, 112, 332, 9, 34, '#6e4525');
  if (!alt) rect(g, 104, 306, 24, 16, '#7fe3d0');                      // diff: bench cushion gone
  if (!alt) { ell(g, 82, 316, 17, 8, '#c65b39'); circ(g, 74, 310, 6, '#ffb340'); circ(g, 90, 310, 6, '#e05252'); } // diff: fruit bowl gone
  line(g, 516, 362, 516, 300, '#6e4525', 6);
  rect(g, 494, 262, 44, 40, '#ffb340'); tri(g, 488, 262, 544, 262, 516, 236, '#c65b39');
  circ(g, 516, 280, 9, '#5d4028'); line(g, 506, 296, 526, 296, '#8a5a33', 4);
  if (!alt) { circ(g, 516, 278, 6, '#5b8dd9'); circ(g, 514, 276, 1.8, '#12304a'); tri(g, 521, 278, 528, 280, 521, 282, '#ffb340'); } // diff: bird gone
  // kite + bee
  if (!alt) {
    tri(g, 96, 120, 124, 152, 96, 184, '#e05252'); tri(g, 96, 120, 68, 152, 96, 184, '#ffd23e');
    g.strokeStyle = 'rgba(90,58,32,.7)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(96, 184); g.quadraticCurveTo(130, 240, 176, 320); g.stroke();
  }                                                                     // diff: kite gone
  ell(g, 448, 322, 11, 8, '#ffd23e'); rect(g, 444, 315, 5, 14, '#33415e'); rect(g, 453, 315, 5, 14, '#33415e');
  ell(g, 446, 310, 8, 5, 'rgba(255,255,255,.75)');
  if (alt) ell(g, 372, 322, 11, 8, '#ffd23e');                          // diff: extra bee
  if (alt) { rect(g, 368, 315, 5, 14, '#33415e'); ell(g, 370, 310, 8, 5, 'rgba(255,255,255,.75)'); }
}

// ---------------------------------------------------------------- registry
// diffs: click targets in panel coordinates. par: seconds for a 3-star pace.
const SCENES = [
  { id: 'harbor', name: 'Harbor Dawn', paint: paintHarbor, par: 75, hints: 3, diffs: [
    { x: 88, y: 78, r: 44, label: 'the sun shrank' },
    { x: 468, y: 96, r: 32, label: 'a seagull vanished' },
    { x: 492, y: 161, r: 32, label: 'the lighthouse lamp went dark' },
    { x: 228, y: 252, r: 44, label: 'the sail changed color' },
    { x: 208, y: 204, r: 28, label: 'the pennant is gone' },
    { x: 358, y: 343, r: 30, label: 'a crate is missing' },
    { x: 93, y: 313, r: 28, label: 'a cottage window went dark' },
  ]},
  { id: 'kitchen', name: 'Cozy Kitchen', paint: paintKitchen, par: 90, hints: 3, diffs: [
    { x: 431, y: 82, r: 78, label: 'the curtains changed color' },
    { x: 456, y: 168, r: 30, label: 'the sill plant vanished' },
    { x: 132, y: 92, r: 38, label: 'the clock hands moved' },
    { x: 282, y: 133, r: 28, label: 'a jam jar is missing' },
    { x: 115, y: 306, r: 36, label: 'the oven glow went out' },
    { x: 350, y: 252, r: 28, label: 'an orange is missing' },
    { x: 104, y: 394, r: 48, label: 'the rug changed color' },
    { x: 300, y: 84, r: 32, label: 'the pendant bulb went out' },
  ]},
  { id: 'forest', name: 'Forest Camp', paint: paintForest, par: 90, hints: 3, diffs: [
    { x: 310, y: 120, r: 28, label: 'the bright star vanished' },
    { x: 238, y: 338, r: 46, label: 'the tent changed color' },
    { x: 268, y: 276, r: 28, label: 'the tent flag is gone' },
    { x: 392, y: 315, r: 32, label: 'the campfire sparks vanished' },
    { x: 146, y: 378, r: 34, label: 'the backpack changed color' },
    { x: 139, y: 196, r: 28, label: 'the owl is winking' },
    { x: 300, y: 404, r: 28, label: 'a stepping stone is missing' },
    { x: 210, y: 389, r: 28, label: 'a mushroom turned purple' },
  ]},
  { id: 'market', name: 'Night Market', paint: paintMarket, par: 100, hints: 3, diffs: [
    { x: 280, y: 103, r: 30, label: 'a string-light bulb is missing' },
    { x: 140, y: 245, r: 28, label: 'an apple turned green' },
    { x: 326, y: 262, r: 36, label: 'a pink lantern vanished' },
    { x: 466, y: 262, r: 32, label: 'a toy ball changed color' },
    { x: 497, y: 308, r: 34, label: 'the gift box is gone' },
    { x: 516, y: 123, r: 38, label: 'the sign text changed' },
    { x: 516, y: 168, r: 32, label: 'the pole lantern vanished' },
    { x: 300, y: 397, r: 34, label: 'the drum changed color' },
  ]},
  { id: 'snow', name: 'Snowy Village', paint: paintSnow, par: 110, hints: 3, diffs: [
    { x: 58, y: 308, r: 30, label: 'a cabin window went dark' },
    { x: 488, y: 148, r: 30, label: 'a smoke puff vanished' },
    { x: 280, y: 291, r: 30, label: 'the carrot nose flipped' },
    { x: 268, y: 305, r: 32, label: 'the scarf changed color' },
    { x: 268, y: 358, r: 28, label: 'a snowman button is missing' },
    { x: 155, y: 365, r: 32, label: 'the sled gift vanished' },
    { x: 330, y: 92, r: 30, label: 'a bird vanished' },
    { x: 392, y: 330, r: 30, label: 'the lantern changed color' },
    { x: 352, y: 232, r: 30, label: 'the pine star vanished' },
  ]},
  { id: 'desert', name: 'Desert Oasis', paint: paintDesert, par: 115, hints: 3, diffs: [
    { x: 410, y: 62, r: 30, label: 'a bird vanished' },
    { x: 425, y: 182, r: 32, label: 'the pyramid capstone darkened' },
    { x: 174, y: 296, r: 42, label: 'the small palm vanished' },
    { x: 388, y: 330, r: 36, label: 'the saddle blanket changed color' },
    { x: 508, y: 318, r: 30, label: 'the cactus flower vanished' },
    { x: 94, y: 259, r: 28, label: 'the tent flag is gone' },
    { x: 168, y: 328, r: 22, label: 'the blue jar vanished' },
    { x: 272, y: 390, r: 28, label: 'the scorpion sting vanished' },
    { x: 196, y: 368, r: 28, label: 'the lily flower vanished' },
  ]},
  { id: 'reef', name: 'Underwater Reef', paint: paintReef, par: 125, hints: 3, diffs: [
    { x: 150, y: 382, r: 34, label: 'a coral changed color' },
    { x: 474, y: 380, r: 32, label: 'a seaweed strand vanished' },
    { x: 268, y: 140, r: 32, label: 'the pink fish vanished' },
    { x: 430, y: 110, r: 38, label: 'the big fish changed color' },
    { x: 246, y: 252, r: 30, label: 'a turtle flipper vanished' },
    { x: 196, y: 336, r: 30, label: 'the octopus stopped smiling' },
    { x: 353, y: 356, r: 34, label: 'the gold coins vanished' },
    { x: 262, y: 396, r: 28, label: 'a starfish vanished' },
    { x: 446, y: 172, r: 28, label: 'a bubble vanished' },
    { x: 512, y: 59, r: 30, label: 'the jellyfish bow vanished' },
  ]},
  { id: 'rooftop', name: 'Rooftop Garden', paint: paintRooftop, par: 135, hints: 3, diffs: [
    { x: 159, y: 110, r: 32, label: 'the antenna vanished' },
    { x: 372, y: 266, r: 30, label: 'a string-light bulb is missing' },
    { x: 463, y: 340, r: 48, label: 'the flowers changed color' },
    { x: 315, y: 337, r: 34, label: 'the apples vanished' },
    { x: 383, y: 396, r: 32, label: 'the watering can changed color' },
    { x: 82, y: 312, r: 32, label: 'the fruit bowl vanished' },
    { x: 516, y: 278, r: 30, label: 'the birdhouse bird vanished' },
    { x: 96, y: 152, r: 40, label: 'the kite vanished' },
    { x: 372, y: 322, r: 28, label: 'an extra bee appeared' },
    { x: 116, y: 314, r: 28, label: 'the bench cushion vanished' },
  ]},
];
