// Layout and tuning for Harbor Twins. The playfield is a fixed 1280x800
// logical area; the renderer scales it to the window, so no rule below
// depends on the screen size.

export const FIELD = { width: 1280, height: 800 };

// The two pictures. Both panels share one coordinate space, 596x560, so a
// difference found in either panel rings the same spot in both.
export const PANEL = { width: 596, height: 560, top: 116, leftX: 28, rightX: 656 };

export const LEVELS = [
  { name: 'Morning harbor', seconds: 90, hintCost: 50 },
  { name: 'Market at dusk', seconds: 80, hintCost: 60 },
  { name: 'Cabin in the pines', seconds: 70, hintCost: 70 },
];

export const SCORE = {
  find: 100,
  streakStep: 25,
  wrongSeconds: 5,
  timeBonusPerSecond: 5,
  hintsPerLevel: 3,
};

export const PALETTE = {
  backdrop: '#14202e',
  header: '#1b2c3f',
  panelEdge: '#0c1622',
  text: '#f2f5f7',
  muted: '#9db4c6',
  accent: '#ffb703',
  good: '#37d67a',
  bad: '#ff5964',
  button: '#24425e',
  buttonEdge: '#3a6285',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
export const BEST_KEY = 'harbor-twins.best';
