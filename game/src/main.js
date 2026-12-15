// Twin Lanterns — game flow: levels, timer, score, combo, hints, stars,
// level select with saved progress, pause/restart, and screenshot presets.
'use strict';

const $ = (id) => document.getElementById(id);
const canvasL = $('canvas-left'), canvasR = $('canvas-right');
const ctxL = canvasL.getContext('2d'), ctxR = canvasR.getContext('2d');
const SAVE_KEY = 'twin-lanterns-progress-v1';

const game = {
  levelIndex: 0, scene: null, found: new Set(), hintsLeft: 3, mistakes: 0,
  score: 0, combo: 1, comboTimer: 0, elapsed: 0, running: false, paused: false,
  finished: false, hintPulse: null, wrongMarks: [], popMarks: [],
  startedAt: 0, lastTick: 0,
};
let progress = loadProgress();
// Which overlay is up ('pause' | 'select' | 'finish' | null), where the level
// select was opened from, and the finish card HTML so Back can restore it.
let overlayKind = null, selectFrom = null, lastFinishHtml = '';
let starTimers = [];

function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* private mode: play unsaved */ }
  return { unlocked: 1, stars: {}, best: {} };
}
function saveProgress() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch (e) { /* ignore */ }
}

// Paint a scene once to an offscreen canvas; frames blit it and draw markers.
function renderScene(scene, alt) {
  const c = document.createElement('canvas');
  c.width = PW; c.height = PH;
  scene.paint(c.getContext('2d'), alt);
  return c;
}
let panelArt = [null, null];

function startLevel(index, keepScore) {
  starTimers.forEach(clearTimeout); starTimers = [];
  game.levelIndex = index;
  game.scene = SCENES[index];
  game.found = new Set();
  game.hintsLeft = game.scene.hints;
  game.mistakes = 0;
  game.combo = 1; game.comboTimer = 0;
  game.elapsed = 0; game.paused = false; game.finished = false;
  game.hintPulse = null; game.wrongMarks = []; game.popMarks = [];
  if (!keepScore) game.score = 0;
  panelArt = [renderScene(game.scene, false), renderScene(game.scene, true)];
  game.running = true;
  game.startedAt = performance.now();
  game.lastTick = performance.now();
  hideOverlay();
  SoundBox.levelStart();
  setStatus(`Level ${index + 1}: ${game.scene.name} — find all ${game.scene.diffs.length} differences.`);
  refreshHud();
  drawPanels(performance.now());
}

function remaining() { return game.scene.diffs.length - game.found.size; }
function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function refreshHud() {
  const n = game.scene.diffs.length;
  $('hud-level').textContent = `Level ${game.levelIndex + 1}/${SCENES.length} · ${game.scene.name}`;
  $('hud-remaining').textContent = `${remaining()} left`;
  $('divider-badge').innerHTML = `${remaining()}<br>left`;
  $('hud-found').textContent = `Found ${game.found.size}/${n}`;
  $('hud-time').textContent = `⏱ ${fmtTime(game.elapsed)}`;
  $('hud-score').textContent = `Score ${game.score}`;
  const comboEl = $('hud-combo');
  comboEl.textContent = `Combo ×${game.combo}`;
  comboEl.classList.toggle('hot', game.combo >= 3);
  $('hint-count').textContent = game.hintsLeft;
  $('btn-hint').disabled = game.hintsLeft <= 0 || game.finished;
  $('progress-bar').style.width = `${(game.found.size / n) * 100}%`;
}

function setStatus(msg) { $('status-msg').textContent = msg; }

function drawMarkers(g, now) {
  game.scene.diffs.forEach((d, i) => {
    if (!game.found.has(i)) return;
    const pop = game.popMarks.find((p) => p.index === i);
    const scale = pop ? 1 + 0.45 * Math.max(0, 1 - (now - pop.at) / 320) : 1;
    g.strokeStyle = '#ff3355'; g.lineWidth = 4;
    g.beginPath(); g.arc(d.x, d.y, d.r * 0.82 * scale, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.6;
    g.beginPath(); g.arc(d.x, d.y, d.r * 0.82 * scale + 3.5, 0, 7); g.stroke();
    g.fillStyle = '#ff3355';
    g.beginPath(); g.arc(d.x + d.r * 0.58 * scale, d.y - d.r * 0.58 * scale, 11, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center';
    g.fillText('✓', d.x + d.r * 0.58 * scale, d.y - d.r * 0.58 * scale + 4.5);
  });
  if (game.hintPulse && now - game.hintPulse.at < 2400) {
    const d = game.scene.diffs[game.hintPulse.index];
    const phase = ((now - game.hintPulse.at) % 800) / 800;
    g.strokeStyle = `rgba(255,210,62,${1 - phase})`; g.lineWidth = 5;
    g.beginPath(); g.arc(d.x, d.y, 14 + phase * 44, 0, 7); g.stroke();
    g.strokeStyle = '#ffd23e'; g.lineWidth = 3; g.setLineDash([7, 6]);
    g.beginPath(); g.arc(d.x, d.y, d.r * 0.9, 0, 7); g.stroke(); g.setLineDash([]);
    g.fillStyle = 'rgba(255,210,62,.22)';
    g.beginPath(); g.arc(d.x, d.y, d.r * 0.9, 0, 7); g.fill();
    g.fillStyle = '#ffd23e'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center';
    g.fillText('?', d.x, d.y - d.r * 0.9 - 8);
  }
  game.wrongMarks = game.wrongMarks.filter((w) => now - w.at < 750);
  game.wrongMarks.forEach((w) => {
    const a = 1 - (now - w.at) / 750;
    g.strokeStyle = `rgba(255,60,60,${a})`; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(w.x - 13, w.y - 13); g.lineTo(w.x + 13, w.y + 13);
    g.moveTo(w.x + 13, w.y - 13); g.lineTo(w.x - 13, w.y + 13);
    g.stroke();
  });
}

function drawPanels(now) {
  [[ctxL, 0], [ctxR, 1]].forEach(([g, side]) => {
    g.drawImage(panelArt[side], 0, 0);
    drawMarkers(g, now);
  });
}

function panelPoint(canvas, event) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - r.left) * (PW / r.width),
    y: (event.clientY - r.top) * (PH / r.height),
  };
}

function handleClick(x, y) {
  if (!game.running || game.paused || game.finished) return 'ignored';
  SoundBox.unlock();
  let best = -1, bestDist = Infinity;
  game.scene.diffs.forEach((d, i) => {
    if (game.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  const now = performance.now();
  if (best >= 0) {
    game.found.add(best);
    game.popMarks.push({ index: best, at: now });
    if (game.hintPulse && game.hintPulse.index === best) game.hintPulse = null;
    const gained = 100 * game.combo;
    game.score += gained;
    SoundBox.found(game.combo);
    setStatus(`Found: ${game.scene.diffs[best].label}! +${gained} · ${remaining()} left.`);
    game.combo = Math.min(game.combo + 1, 8);
    game.comboTimer = comboWindow();
    refreshHud(); drawPanels(now);
    if (remaining() === 0) finishLevel();
    return 'found';
  }
  // A click on an already-found ring is free; anywhere else is a mistake.
  const onFound = game.scene.diffs.some((d, i) => game.found.has(i) && Math.hypot(x - d.x, y - d.y) <= d.r);
  if (onFound) return 'already';
  game.mistakes += 1;
  game.combo = 1; game.comboTimer = 0;
  game.score = Math.max(0, game.score - 25);
  game.elapsed += 3;
  game.wrongMarks.push({ x, y, at: now });
  SoundBox.wrong();
  $('stage').classList.remove('shake'); void $('stage').offsetWidth;
  $('stage').classList.add('shake');
  setStatus(`Not a difference — −25 points, +3s. ${remaining()} left.`);
  refreshHud(); drawPanels(now);
  return 'wrong';
}

function useHint() {
  if (!game.running || game.paused || game.finished || game.hintsLeft <= 0) return false;
  const open = game.scene.diffs.map((d, i) => i).filter((i) => !game.found.has(i));
  if (!open.length) return false;
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - 50);
  game.hintPulse = { index: open[0], at: performance.now() };
  SoundBox.hint();
  setStatus(`Hint: look where the gold ring pulses. −50 points, ${game.hintsLeft} hints left.`);
  refreshHud();
  return true;
}

// Later levels have more differences spread wider; give the combo chain a
// longer window so it stays reachable.
function comboWindow() { return 12 + game.levelIndex * 1.5; }

// Campaign total is the sum of per-level best scores, so replaying a level
// can only raise it by beating your own best — never by farming repeats.
function campaignTotal() {
  return Object.values(progress.best).reduce((a, b) => a + b, 0);
}

function starRating() {
  let stars = 1;
  if (game.elapsed <= game.scene.par * 1.6 && game.mistakes <= 5) stars = 2;
  // One hint is allowed on a 3-star run; par pace + clean clicking is the bar.
  if (game.elapsed <= game.scene.par && game.mistakes <= 2 && game.hintsLeft >= game.scene.hints - 1) stars = 3;
  return stars;
}

function finishLevel() {
  game.finished = true; game.running = false;
  const timeBonus = Math.max(0, Math.round((game.scene.par * 2 - game.elapsed) * 2));
  game.score += timeBonus;
  const stars = starRating();
  const id = game.scene.id;
  progress.stars[id] = Math.max(progress.stars[id] || 0, stars);
  progress.best[id] = Math.max(progress.best[id] || 0, game.score);
  progress.unlocked = Math.max(progress.unlocked, Math.min(SCENES.length, game.levelIndex + 2));
  saveProgress();
  SoundBox.win();
  starTimers.forEach(clearTimeout);
  starTimers = [0, 1, 2].filter((i) => i < stars)
    .map((i) => setTimeout(() => SoundBox.star(i), 350 + i * 220));
  refreshHud();
  const last = game.levelIndex === SCENES.length - 1;
  const starHtml = [1, 2, 3].map((i) =>
    `<span class="${i <= stars ? '' : 'dim'}">★</span>`).join('');
  lastFinishHtml = `
    <div class="card">
      <h2>${last ? '🏆 Campaign Complete!' : '🎉 Level Complete!'}</h2>
      <div class="stars">${starHtml}</div>
      <p>${game.scene.name} — all ${game.scene.diffs.length} differences found.</p>
      <table>
        <tr><td>Time</td><td>${fmtTime(game.elapsed)} (par ${fmtTime(game.scene.par)})</td></tr>
        <tr><td>Mistakes</td><td>${game.mistakes}</td></tr>
        <tr><td>Hints used</td><td>${game.scene.hints - game.hintsLeft}</td></tr>
        <tr><td>Time bonus</td><td>+${timeBonus}</td></tr>
        <tr><td>Level score</td><td>${game.score}</td></tr>
        <tr><td>Campaign total (best scores)</td><td>${campaignTotal()}</td></tr>
      </table>
      <div class="row">
        ${last ? '' : '<button id="ov-next">Next level ▶</button>'}
        <button id="ov-replay" class="ghost">↻ Replay</button>
        <button id="ov-levels" class="ghost">🗺 Levels</button>
      </div>
    </div>`;
  showOverlay(lastFinishHtml, 'finish');
  bindFinishButtons();
  setStatus(last ? 'You finished every scene. Replay any level for 3 stars!' : 'Level complete!');
}

function bindFinishButtons() {
  const last = game.levelIndex === SCENES.length - 1;
  if (!last && $('ov-next')) $('ov-next').onclick = () => { SoundBox.click(); startLevel(game.levelIndex + 1, false); };
  $('ov-replay').onclick = () => { SoundBox.click(); startLevel(game.levelIndex, false); };
  $('ov-levels').onclick = () => { SoundBox.click(); showLevelSelect(); };
}

function showOverlay(html, kind) {
  const ov = $('overlay');
  ov.innerHTML = html;
  ov.classList.remove('hidden');
  overlayKind = kind || null;
}
function hideOverlay() { $('overlay').classList.add('hidden'); overlayKind = null; }

function showLevelSelect() {
  if (overlayKind !== 'select') selectFrom = overlayKind;
  game.paused = true;
  const tiles = SCENES.map((scene, i) => {
    const locked = i >= progress.unlocked;
    const stars = progress.stars[scene.id] || 0;
    return `<button class="level-tile ${locked ? 'locked' : ''}" data-level="${i}" ${locked ? 'disabled' : ''}>
      <canvas class="thumb" width="280" height="210" data-thumb="${i}"></canvas>
      <div class="lname">${i + 1}. ${scene.name}</div>
      <div class="lstars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <div class="lmeta">${scene.diffs.length} differences · par ${fmtTime(scene.par)}${locked ? ' · 🔒 locked' : ''}</div>
    </button>`;
  }).join('');
  const totalStars = Object.values(progress.stars).reduce((a, b) => a + b, 0);
  showOverlay(`
    <div class="card">
      <h1>🏮 Twin Lanterns</h1>
      <p>Two pictures, a handful of sneaky differences. Click each one you spot —
         chain finds for combo points, but wrong clicks cost time.<br>
         Progress: ${totalStars}/${SCENES.length * 3} stars · best scores are saved on this device.</p>
      <div id="level-grid">${tiles}</div>
      <div class="row"><button id="ov-close" class="ghost">▶ Back to game</button></div>
    </div>`, 'select');
  document.querySelectorAll('[data-thumb]').forEach((c) => {
    const scene = SCENES[Number(c.dataset.thumb)];
    const g = c.getContext('2d');
    g.save(); g.scale(0.5, 0.5); scene.paint(g, false); g.restore();
  });
  document.querySelectorAll('.level-tile').forEach((tile) => {
    tile.onclick = () => { SoundBox.click(); startLevel(Number(tile.dataset.level), false); };
  });
  $('ov-close').onclick = () => { SoundBox.click(); closeLevelSelect(); };
}

// Back from level select returns to wherever it was opened from: the pause
// card stays paused, the finish card comes back, plain play resumes.
function closeLevelSelect() {
  if (selectFrom === 'pause') { showPause(); return; }
  if (selectFrom === 'finish') {
    showOverlay(lastFinishHtml, 'finish');
    bindFinishButtons();
    return;
  }
  game.paused = false;
  hideOverlay();
}

function showPause() {
  game.paused = true;
  showOverlay(`<div class="card"><h2>⏸ Paused</h2>
    <p>${game.scene.name} · ${remaining()} differences left · ${fmtTime(game.elapsed)}</p>
    <div class="row"><button id="ov-resume">▶ Resume</button>
    <button id="ov-restart" class="ghost">↻ Restart level</button>
    <button id="ov-levels2" class="ghost">🗺 Levels</button></div></div>`, 'pause');
  $('ov-resume').onclick = togglePause;
  $('ov-restart').onclick = () => startLevel(game.levelIndex, false);
  $('ov-levels2').onclick = showLevelSelect;
}

function togglePause() {
  if (game.finished || overlayKind === 'finish') return;
  if (overlayKind === 'select') { closeLevelSelect(); return; }
  if (overlayKind === 'pause') {
    game.paused = false; hideOverlay(); setStatus('Resumed.');
  } else {
    showPause();
  }
}

// Main loop: timer, combo decay, marker animation.
function tick(now) {
  requestAnimationFrame(tick);
  if (!game.scene) return;
  const dt = Math.min(0.1, (now - game.lastTick) / 1000);
  game.lastTick = now;
  if (game.running && !game.paused && !game.finished) {
    game.elapsed += dt;
    if (game.comboTimer > 0) {
      game.comboTimer -= dt;
      if (game.comboTimer <= 0 && game.combo > 1) {
        game.combo = 1;
        setStatus(`Combo cooled down. Chain finds within ${comboWindow()}s to rebuild it.`);
      }
    }
    if (Math.floor(game.elapsed * 2) !== Math.floor((game.elapsed - dt) * 2)) refreshHud();
  }
  if (game.hintPulse || game.wrongMarks.length || game.popMarks.length) {
    game.popMarks = game.popMarks.filter((p) => now - p.at < 400);
    drawPanels(now);
  }
}

// pointerdown (not click) so touch taps register instantly with no
// double-tap-zoom delay; primary button / touch / pen only.
function onPanelPointer(canvas, e) {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const p = panelPoint(canvas, e);
  handleClick(p.x, p.y);
}
canvasL.addEventListener('pointerdown', (e) => onPanelPointer(canvasL, e));
canvasR.addEventListener('pointerdown', (e) => onPanelPointer(canvasR, e));
$('btn-hint').onclick = () => useHint();
$('btn-pause').onclick = () => togglePause();
$('btn-restart').onclick = () => { SoundBox.click(); startLevel(game.levelIndex, false); };
$('btn-levels').onclick = () => { SoundBox.click(); showLevelSelect(); };
$('btn-sound').onclick = () => {
  const muted = SoundBox.toggleMute();
  $('btn-sound').textContent = muted ? '🔇' : '🔊';
};
document.addEventListener('keydown', (e) => {
  const t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
  const k = e.key.toLowerCase();
  if (k === 'm') { $('btn-sound').click(); return; }
  // While a card is up, only pause/back keys work — no hinting, restarting,
  // level-jumping, or opening select over the finish card.
  if (overlayKind) {
    if (k === 'p' || k === 'escape') togglePause();
    return;
  }
  if (k === 'h') useHint();
  else if (k === 'p' || k === 'escape') togglePause();
  else if (k === 'r') startLevel(game.levelIndex, false);
  else if (k === 'l') showLevelSelect();
  else if (/^[1-8]$/.test(k) && Number(k) <= progress.unlocked) startLevel(Number(k) - 1, false);
});

// Screenshot presets (?shot=cover|levels|play|win): staged, honest game states.
function applyShotPreset(name) {
  if (name === 'cover') {
    startLevel(3, false);                       // Night Market, mid-hunt
    [0, 2, 4].forEach((i) => game.found.add(i));
    game.score = 600; game.combo = 4; game.elapsed = 47; game.mistakes = 1;
    setStatus('Found: a pink lantern vanished! +300 · 5 left.');
    refreshHud(); drawPanels(performance.now());
  } else if (name === 'play') {
    startLevel(6, false);                       // Underwater Reef
    [2, 3].forEach((i) => game.found.add(i));
    game.score = 300; game.combo = 3; game.elapsed = 38;
    game.hintPulse = { index: 6, at: performance.now() - 200 };
    setStatus('Hint: look where the gold ring pulses. −50 points, 2 hints left.');
    game.hintsLeft = 2;
    refreshHud(); drawPanels(performance.now());
  } else if (name === 'levels') {
    progress = { unlocked: 8, stars: { harbor: 3, kitchen: 3, forest: 2, market: 2, snow: 1 }, best: {} };
    startLevel(0, false);
    showLevelSelect();
  } else if (name === 'win') {
    startLevel(7, false);
    game.scene.diffs.forEach((d, i) => game.found.add(i));
    game.score = 2900; game.elapsed = 96; game.mistakes = 1;
    progress.best = { harbor: 1500, kitchen: 1600, forest: 1550, market: 1700,
      snow: 1650, desert: 1600, reef: 1800 };
    drawPanels(performance.now());
    finishLevel();
  }
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShotPreset(shot);
else { startLevel(0, false); showLevelSelect(); }
requestAnimationFrame(tick);

// Small handle for automated play-testing.
window.__game = { game, SCENES, startLevel, handleClick, useHint, remaining,
  showLevelSelect, closeLevelSelect, togglePause, campaignTotal, starRating,
  comboWindow, overlayKind: () => overlayKind, starTimers: () => starTimers.length,
  progress: () => progress };
