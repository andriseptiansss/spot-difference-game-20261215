// All drawing for Harbor Twins: header, the two panels, markers, footer
// buttons and the title / clear / over / win cards.

import { FIELD, PANEL, PALETTE, FONT } from './config.js';
import { drawScene } from './scenes.js';
import {
  SCREEN_TITLE, SCREEN_PLAY, SCREEN_CLEAR, SCREEN_OVER, SCREEN_WIN,
} from './game.js';
import { rect, roundRect, circle, line } from './draw.js';
import { isMuted } from './audio.js';

function text(ctx, value, x, y, size, colour, align = 'left', weight = '600') {
  ctx.font = weight + ' ' + size + 'px ' + FONT;
  ctx.fillStyle = colour;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

/** Buttons visible right now, in logical coordinates, for click handling. */
export function getButtons(game) {
  const buttons = [];
  if (game.screen === SCREEN_PLAY) {
    buttons.push({ id: 'hint', x: 28, y: 700, w: 168, h: 52, label: 'Hint (' + game.hintsLeft + ')  H' });
    buttons.push({ id: 'pause', x: 212, y: 700, w: 140, h: 52, label: game.paused && !game.staged ? 'Resume  P' : 'Pause  P' });
    buttons.push({ id: 'restart', x: 368, y: 700, w: 150, h: 52, label: 'Restart  R' });
    buttons.push({ id: 'sound', x: 534, y: 700, w: 150, h: 52, label: isMuted() ? 'Sound off  M' : 'Sound on  M' });
  }
  if (game.screen === SCREEN_TITLE) {
    buttons.push({ id: 'start', x: 530, y: 512, w: 220, h: 58, label: 'Start  Enter' });
  }
  if (game.screen === SCREEN_CLEAR) {
    buttons.push({ id: 'next', x: 530, y: 512, w: 220, h: 58, label: 'Next level  Enter' });
  }
  if (game.screen === SCREEN_OVER) {
    buttons.push({ id: 'retry', x: 440, y: 512, w: 190, h: 58, label: 'Try again  Enter' });
    buttons.push({ id: 'title', x: 650, y: 512, w: 190, h: 58, label: 'Title screen' });
  }
  if (game.screen === SCREEN_WIN) {
    buttons.push({ id: 'start', x: 530, y: 512, w: 220, h: 58, label: 'Play again  Enter' });
  }
  return buttons;
}

function drawButton(ctx, button, hoverId) {
  const hot = hoverId === button.id;
  roundRect(ctx, button.x, button.y, button.w, button.h, 12, hot ? '#31597e' : PALETTE.button);
  ctx.strokeStyle = hot ? PALETTE.accent : PALETTE.buttonEdge;
  ctx.lineWidth = hot ? 3 : 2;
  ctx.beginPath();
  ctx.roundRect(button.x, button.y, button.w, button.h, 12);
  ctx.stroke();
  text(ctx, button.label, button.x + button.w / 2, button.y + button.h / 2 + 1, 20, PALETTE.text, 'center', '700');
}

function drawHeader(ctx, game, now) {
  rect(ctx, 0, 0, FIELD.width, 104, PALETTE.header);
  text(ctx, 'HARBOR TWINS', 28, 34, 30, PALETTE.text, 'left', '800');
  text(ctx, 'Level ' + (game.levelIndex + 1) + ' of 3 - ' + game.level.name, 28, 72, 19, PALETTE.muted);
  text(ctx, 'Score ' + game.score, 1252, 34, 28, PALETTE.accent, 'right', '800');
  text(ctx, 'Best ' + Math.max(game.best, game.score), 1252, 72, 18, PALETTE.muted, 'right');

  // The counter the whole game hangs on: how many are still hiding.
  const total = game.differences.length;
  roundRect(ctx, 490, 12, 300, 58, 16, '#0f2233');
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(490, 12, 300, 58, 16);
  ctx.stroke();
  const left = game.remaining;
  text(ctx, left === 0 ? 'All found' : left + (left === 1 ? ' difference left' : ' differences left'),
    640, 34, 25, PALETTE.text, 'center', '800');
  for (let i = 0; i < total; i += 1) {
    const px = 640 + (i - (total - 1) / 2) * 26;
    circle(ctx, px, 58, 7, i < game.found.size ? PALETTE.good : '#3a546e');
  }

  // Timer bar. It turns red and pulses when time gets tight.
  const frac = Math.max(0, game.timeLeft / game.level.seconds);
  const tight = game.timeLeft <= 15 && game.screen === SCREEN_PLAY;
  rect(ctx, 0, 96, FIELD.width, 8, '#0c1622');
  const barColour = tight ? PALETTE.bad : '#2ec4b6';
  ctx.save();
  if (tight) ctx.globalAlpha = 0.65 + 0.35 * Math.sin(now * 9);
  rect(ctx, 0, 96, FIELD.width * frac, 8, barColour);
  ctx.restore();
  const seconds = Math.ceil(game.timeLeft);
  const clock = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  text(ctx, clock, 640, 88, 17, tight ? PALETTE.bad : PALETTE.muted, 'center', '700');
}

function drawMarkers(ctx, game, now) {
  for (const panelX of [PANEL.leftX, PANEL.rightX]) {
    game.differences.forEach((diff, i) => {
      const cx = panelX + diff.x;
      const cy = PANEL.top + diff.y;
      if (game.found.has(i)) {
        const pulse = 1 + 0.05 * Math.sin(now * 4 + i);
        ctx.beginPath();
        ctx.arc(cx, cy, diff.r * 0.82 * pulse, 0, Math.PI * 2);
        ctx.strokeStyle = PALETTE.good;
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, diff.r * 0.82 * pulse + 5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 2;
        ctx.stroke();
        line(ctx, cx - 10, cy + 1, cx - 3, cy + 9, PALETTE.good, 5);
        line(ctx, cx - 3, cy + 9, cx + 12, cy - 9, PALETTE.good, 5);
      } else if (game.screen === SCREEN_OVER) {
        // Time ran out: show where the rest were hiding.
        ctx.save();
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.arc(cx, cy, diff.r * 0.82, 0, Math.PI * 2);
        ctx.strokeStyle = PALETTE.bad;
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();
      }
    });
    if (game.hintMark && now < game.hintMark.until) {
      const diff = game.differences[game.hintMark.index];
      const grow = 1 + 0.35 * Math.sin(now * 7);
      ctx.beginPath();
      ctx.arc(panelX + diff.x, PANEL.top + diff.y, diff.r * 1.15 * grow, 0, Math.PI * 2);
      ctx.strokeStyle = PALETTE.accent;
      ctx.lineWidth = 5;
      ctx.stroke();
    }
    if (game.wrongMark && now < game.wrongMark.until) {
      const cx = panelX + game.wrongMark.x;
      const cy = PANEL.top + game.wrongMark.y;
      line(ctx, cx - 14, cy - 14, cx + 14, cy + 14, PALETTE.bad, 6);
      line(ctx, cx + 14, cy - 14, cx - 14, cy + 14, PALETTE.bad, 6);
    }
  }
}

function drawPanels(ctx, game, now, keyboardCursor) {
  const panels = [
    { x: PANEL.leftX, right: false, tag: 'ORIGINAL' },
    { x: PANEL.rightX, right: true, tag: 'CHANGED COPY' },
  ];
  for (const panel of panels) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    rect(ctx, panel.x, PANEL.top, PANEL.width, PANEL.height, '#000000');
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(panel.x, PANEL.top, PANEL.width, PANEL.height, 14);
    ctx.clip();
    ctx.translate(panel.x, PANEL.top);
    drawScene(ctx, game.levelIndex, panel.right);
    ctx.restore();
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(panel.x, PANEL.top, PANEL.width, PANEL.height, 14);
    ctx.stroke();
    roundRect(ctx, panel.x + 12, PANEL.top + 12, panel.tag.length * 11 + 22, 30, 8, 'rgba(12,22,34,0.72)');
    text(ctx, panel.tag, panel.x + 23, PANEL.top + 28, 16, '#ffffff', 'left', '800');
  }
  drawMarkers(ctx, game, now);
  if (keyboardCursor && game.screen === SCREEN_PLAY) {
    const panelX = game.cursor.panel === 0 ? PANEL.leftX : PANEL.rightX;
    const cx = panelX + game.cursor.x;
    const cy = PANEL.top + game.cursor.y;
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 27, 0, Math.PI * 2);
    ctx.strokeStyle = PALETTE.accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    circle(ctx, cx, cy, 3, PALETTE.accent);
  }
}

function drawFooter(ctx, game, now, hoverId) {
  for (const button of getButtons(game)) {
    if (button.y >= 690) drawButton(ctx, button, hoverId);
  }
  const message = now < game.messageUntil ? game.message : '';
  if (message) {
    text(ctx, message, 28, 772, 19, PALETTE.accent, 'left', '700');
  } else if (game.screen === SCREEN_PLAY) {
    text(ctx, 'Click a spot that differs, in either picture. A wrong click costs 5 seconds.',
      28, 772, 18, PALETTE.muted);
  }
  text(ctx, 'Arrows + Enter also work', 1252, 772, 17, PALETTE.muted, 'right');
  if (game.streak >= 2 && game.screen === SCREEN_PLAY) {
    text(ctx, 'Streak x' + game.streak, 1252, 716, 22, PALETTE.good, 'right', '800');
  }
}

function drawCard(ctx, game, hoverId) {
  ctx.save();
  ctx.fillStyle = 'rgba(10,18,28,0.55)';
  ctx.fillRect(0, 104, FIELD.width, FIELD.height - 104);
  ctx.restore();
  roundRect(ctx, 390, 196, 500, 404, 22, '#1e3449');
  ctx.strokeStyle = PALETTE.buttonEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(390, 196, 500, 404, 22);
  ctx.stroke();

  if (game.screen === SCREEN_TITLE) {
    text(ctx, 'Spot the difference', 640, 258, 40, PALETTE.text, 'center', '800');
    text(ctx, 'Two pictures, almost the same. A few small', 640, 316, 21, PALETTE.muted, 'center', '500');
    text(ctx, 'things changed in the copy on the right.', 640, 346, 21, PALETTE.muted, 'center', '500');
    text(ctx, 'Click each change before the clock runs out.', 640, 388, 21, PALETTE.text, 'center', '600');
    text(ctx, '3 levels - 5, then 6, then 7 differences.', 640, 426, 20, PALETTE.accent, 'center', '700');
    text(ctx, 'Wrong clicks cost time. Hints cost points.', 640, 458, 19, PALETTE.muted, 'center', '500');
  } else if (game.screen === SCREEN_CLEAR) {
    text(ctx, 'Level clear', 640, 258, 42, PALETTE.good, 'center', '800');
    text(ctx, 'Every difference found, with ' + Math.ceil(game.timeLeft) + ' seconds to spare.',
      640, 320, 21, PALETTE.text, 'center', '600');
    text(ctx, 'Time bonus +' + game.lastBonus, 640, 362, 22, PALETTE.accent, 'center', '700');
    text(ctx, 'Score ' + game.score, 640, 408, 26, PALETTE.text, 'center', '800');
    text(ctx, 'The next picture hides one more change.', 640, 452, 19, PALETTE.muted, 'center', '500');
  } else if (game.screen === SCREEN_OVER) {
    text(ctx, 'Out of time', 640, 258, 42, PALETTE.bad, 'center', '800');
    text(ctx, 'You found ' + game.found.size + ' of ' + game.differences.length + '.',
      640, 320, 22, PALETTE.text, 'center', '600');
    const missed = game.differences.filter((diff, i) => !game.found.has(i));
    text(ctx, 'Still hiding, ringed in red behind this card:', 640, 362, 19, PALETTE.muted, 'center', '500');
    missed.slice(0, 3).forEach((diff, i) => {
      text(ctx, '- ' + diff.label, 640, 396 + i * 30, 19, PALETTE.text, 'center', '500');
    });
    text(ctx, 'Score ' + game.score, 640, 492, 22, PALETTE.accent, 'center', '800');
  } else if (game.screen === SCREEN_WIN) {
    text(ctx, 'You found them all', 640, 258, 40, PALETTE.good, 'center', '800');
    text(ctx, 'All three pictures, every last change.', 640, 320, 21, PALETTE.text, 'center', '600');
    text(ctx, 'Final score ' + game.score, 640, 376, 34, PALETTE.accent, 'center', '800');
    text(ctx, 'Best ' + Math.max(game.best, game.score), 640, 424, 21, PALETTE.muted, 'center', '600');
    text(ctx, 'Run it again and beat the clock by more.', 640, 460, 19, PALETTE.muted, 'center', '500');
  }
  for (const button of getButtons(game)) {
    if (button.y < 690) drawButton(ctx, button, hoverId);
  }
}

export function drawGame(ctx, game, now, hoverId, keyboardCursor) {
  rect(ctx, 0, 0, FIELD.width, FIELD.height, PALETTE.backdrop);
  ctx.save();
  if (now < game.shakeUntil) {
    const wobble = Math.sin(now * 90) * 5;
    ctx.translate(wobble, 0);
  }
  drawPanels(ctx, game, now, keyboardCursor);
  ctx.restore();
  drawHeader(ctx, game, now);
  drawFooter(ctx, game, now, hoverId);
  if (game.screen !== SCREEN_PLAY) drawCard(ctx, game, hoverId);
  if (game.paused && !game.staged && game.screen === SCREEN_PLAY) {
    roundRect(ctx, 540, 356, 200, 64, 14, 'rgba(12,22,34,0.85)');
    text(ctx, 'Paused', 640, 388, 28, PALETTE.text, 'center', '800');
  }
}
