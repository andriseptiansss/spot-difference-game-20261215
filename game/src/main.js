// Boot and input for Harbor Twins: canvas scaling, mouse and keyboard,
// the frame loop, and the ?shot= scenes used for screenshots.

import { FIELD, PANEL, BEST_KEY } from './config.js';
import {
  Game, SCREEN_TITLE, SCREEN_PLAY, SCREEN_CLEAR, SCREEN_OVER, SCREEN_WIN,
} from './game.js';
import { drawGame, getButtons } from './render.js';
import {
  playFind, playWrong, playHint, playLevelClear, playLose, playClick, toggleMute,
} from './audio.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const game = new Game();
game.best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;

let scale = 1;
let offsetX = 0;
let offsetY = 0;
let hoverId = null;
let keyboardCursor = false;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
  offsetX = (canvas.width - FIELD.width * scale) / 2;
  offsetY = (canvas.height - FIELD.height * scale) / 2;
}
window.addEventListener('resize', resize);
resize();

function toLogical(event) {
  const rect = canvas.getBoundingClientRect();
  const px = (event.clientX - rect.left) * (canvas.width / rect.width);
  const py = (event.clientY - rect.top) * (canvas.height / rect.height);
  return { x: (px - offsetX) / scale, y: (py - offsetY) / scale };
}

function announce() {
  status.textContent = 'Level ' + (game.levelIndex + 1) + ', ' + game.remaining
    + ' differences left, score ' + game.score + ', '
    + Math.ceil(game.timeLeft) + ' seconds left.';
}

function saveBest() {
  if (game.score > game.best) {
    game.best = game.score;
    localStorage.setItem(BEST_KEY, String(game.best));
  }
}

function pressButton(id) {
  playClick();
  if (id === 'start') game.startRun();
  else if (id === 'next') game.nextLevel();
  else if (id === 'retry') game.retryLevel();
  else if (id === 'title') { game.screen = SCREEN_TITLE; game.resetLevel(0); }
  else if (id === 'hint') { if (game.useHint()) playHint(); }
  else if (id === 'pause') game.paused = !game.paused;
  else if (id === 'restart') game.retryLevel();
  else if (id === 'sound') toggleMute();
  announce();
}

function markAt(x, y) {
  const result = game.clickAt(x, y);
  if (result === 'find') playFind(game.streak);
  else if (result === 'wrong') playWrong();
  else if (result === 'clear') { playLevelClear(); saveBest(); }
  else if (result === 'over') { playLose(); saveBest(); }
  announce();
}

canvas.addEventListener('pointermove', (event) => {
  const point = toLogical(event);
  const button = getButtons(game).find((b) =>
    point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h);
  hoverId = button ? button.id : null;
  canvas.style.cursor = button ? 'pointer' : 'crosshair';
});

canvas.addEventListener('pointerdown', (event) => {
  const point = toLogical(event);
  const button = getButtons(game).find((b) =>
    point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h);
  if (button) {
    pressButton(button.id);
    return;
  }
  if (game.screen !== SCREEN_PLAY) return;
  keyboardCursor = false;
  for (const panelX of [PANEL.leftX, PANEL.rightX]) {
    const x = point.x - panelX;
    const y = point.y - PANEL.top;
    if (x >= 0 && x <= PANEL.width && y >= 0 && y <= PANEL.height) {
      markAt(x, y);
      return;
    }
  }
});

const MOVE_KEYS = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
};

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (MOVE_KEYS[key] && game.screen === SCREEN_PLAY) {
    event.preventDefault();
    keyboardCursor = true;
    const step = event.shiftKey ? 6 : 22;
    game.cursor.x += MOVE_KEYS[key][0] * step;
    game.cursor.y += MOVE_KEYS[key][1] * step;
    if (game.cursor.x < 0 && game.cursor.panel === 1) {
      game.cursor.panel = 0;
      game.cursor.x = PANEL.width;
    } else if (game.cursor.x > PANEL.width && game.cursor.panel === 0) {
      game.cursor.panel = 1;
      game.cursor.x = 0;
    }
    game.cursor.x = Math.max(0, Math.min(PANEL.width, game.cursor.x));
    game.cursor.y = Math.max(0, Math.min(PANEL.height, game.cursor.y));
    return;
  }
  if (key === 'Enter' || key === ' ') {
    event.preventDefault();
    if (game.screen === SCREEN_TITLE || game.screen === SCREEN_WIN) pressButton('start');
    else if (game.screen === SCREEN_CLEAR) pressButton('next');
    else if (game.screen === SCREEN_OVER) pressButton('retry');
    else if (keyboardCursor) markAt(game.cursor.x, game.cursor.y);
    return;
  }
  const lower = key.toLowerCase();
  if (lower === 'h') pressButton('hint');
  else if (lower === 'p' || key === 'Escape') pressButton('pause');
  else if (lower === 'r' && game.screen === SCREEN_PLAY) pressButton('restart');
  else if (lower === 'm') pressButton('sound');
});

// Screenshot scenes: ?shot=1..4 stages a fixed moment, paused, so the
// cover and friends always show the same frame.
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) game.stageShot(shot);
announce();

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (game.step(dt) === 'over') {
    playLose();
    saveBest();
    announce();
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0c1622';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
  drawGame(ctx, game, nowMs / 1000, hoverId, keyboardCursor);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
