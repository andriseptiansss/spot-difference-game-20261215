// Game state and rules for Harbor Twins: levels, timer, scoring, hints.
// Drawing lives in render.js; this file never touches the canvas.

import { LEVELS, SCORE } from './config.js';
import { DIFFERENCES } from './scenes.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_CLEAR = 'clear';
export const SCREEN_OVER = 'over';
export const SCREEN_WIN = 'win';

export class Game {
  constructor() {
    this.score = 0;
    this.best = 0;
    this.levelIndex = 0;
    this.screen = SCREEN_TITLE;
    this.paused = false;
    this.staged = false;
    this.message = '';
    this.messageUntil = 0;
    this.shakeUntil = 0;
    this.wrongMark = null;
    this.hintMark = null;
    this.cursor = { panel: 0, x: 298, y: 280 };
    this.resetLevel(0);
  }

  get level() {
    return LEVELS[this.levelIndex];
  }

  get differences() {
    return DIFFERENCES[this.levelIndex];
  }

  get remaining() {
    return this.differences.length - this.found.size;
  }

  resetLevel(index) {
    this.levelIndex = index;
    this.found = new Set();
    this.timeLeft = this.level.seconds;
    this.hintsLeft = SCORE.hintsPerLevel;
    this.streak = 0;
    this.wrongClicks = 0;
    this.hintMark = null;
    this.wrongMark = null;
    this.paused = false;
    this.lastBonus = 0;
  }

  startRun() {
    this.score = 0;
    this.resetLevel(0);
    this.screen = SCREEN_PLAY;
    this.say('Find ' + this.differences.length + ' differences. Click either picture.');
  }

  say(text, seconds = 2.6) {
    this.message = text;
    this.messageUntil = performance.now() / 1000 + seconds;
  }

  /** Advance the clock. Returns 'over' on the step the timer runs out. */
  step(dt) {
    if (this.screen !== SCREEN_PLAY || this.paused) return null;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.screen = SCREEN_OVER;
      return 'over';
    }
    return null;
  }

  /**
   * A click at panel coordinates. Returns 'find', 'wrong', 'already' or
   * 'clear' so the caller can play the right sound.
   */
  clickAt(x, y) {
    if (this.screen !== SCREEN_PLAY || this.paused) return null;
    let nearest = -1;
    let nearestDist = Infinity;
    this.differences.forEach((diff, i) => {
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = i;
      }
    });
    const diff = this.differences[nearest];
    if (nearestDist <= diff.r) {
      if (this.found.has(nearest)) {
        this.say('Already found that one.');
        return 'already';
      }
      this.found.add(nearest);
      this.streak += 1;
      const gained = SCORE.find + (this.streak - 1) * SCORE.streakStep;
      this.score += gained;
      if (this.hintMark && this.hintMark.index === nearest) this.hintMark = null;
      if (this.remaining === 0) {
        this.lastBonus = Math.round(this.timeLeft) * SCORE.timeBonusPerSecond;
        this.score += this.lastBonus;
        this.screen = this.levelIndex === LEVELS.length - 1 ? SCREEN_WIN : SCREEN_CLEAR;
        return 'clear';
      }
      this.say('Found it, +' + gained + '. ' + this.remaining + ' to go.');
      return 'find';
    }
    this.streak = 0;
    this.wrongClicks += 1;
    this.timeLeft = Math.max(0, this.timeLeft - SCORE.wrongSeconds);
    this.wrongMark = { x, y, until: performance.now() / 1000 + 0.7 };
    this.shakeUntil = performance.now() / 1000 + 0.3;
    this.say('Not there. Minus ' + SCORE.wrongSeconds + ' seconds.');
    if (this.timeLeft <= 0) {
      this.screen = SCREEN_OVER;
      return 'over';
    }
    return 'wrong';
  }

  /** Spend a hint: pulse a ring around one unfound difference. */
  useHint() {
    if (this.screen !== SCREEN_PLAY || this.paused) return false;
    if (this.hintsLeft <= 0) {
      this.say('No hints left on this level.');
      return false;
    }
    const open = this.differences
      .map((diff, i) => i)
      .filter((i) => !this.found.has(i));
    if (open.length === 0) return false;
    const index = open[Math.floor(Math.random() * open.length)];
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - this.level.hintCost);
    this.hintMark = { index, until: performance.now() / 1000 + 2.4 };
    this.say('Hint used, -' + this.level.hintCost + ' points. Watch the ring.');
    return true;
  }

  nextLevel() {
    this.resetLevel(Math.min(this.levelIndex + 1, LEVELS.length - 1));
    this.screen = SCREEN_PLAY;
    this.say('Level ' + (this.levelIndex + 1) + ': ' + this.level.name + '.');
  }

  retryLevel() {
    this.resetLevel(this.levelIndex);
    this.screen = SCREEN_PLAY;
    this.say('Same picture again. You know where some of them hide now.');
  }

  /** Stage a fixed scene for screenshots: ?shot=1..4 in the address. */
  stageShot(name) {
    if (name === '2') {
      this.score = 640;
      this.resetLevel(1);
      this.found = new Set([0, 2, 4]);
      this.timeLeft = 47;
      this.hintsLeft = 2;
      this.screen = SCREEN_PLAY;
    } else if (name === '3') {
      this.score = 1580;
      this.resetLevel(2);
      this.found = new Set([1, 4, 6]);
      this.timeLeft = 38;
      this.hintsLeft = 1;
      this.screen = SCREEN_PLAY;
    } else if (name === '4') {
      this.score = 2415;
      this.resetLevel(2);
      this.found = new Set([0, 1, 2, 3, 4, 5, 6]);
      this.timeLeft = 21;
      this.lastBonus = 105;
      this.screen = SCREEN_WIN;
    } else {
      this.score = 225;
      this.resetLevel(0);
      this.found = new Set([0, 1]);
      this.timeLeft = 64;
      this.streak = 2;
      this.screen = SCREEN_PLAY;
    }
    this.message = '';
    this.paused = true;
    this.staged = true;
  }
}
