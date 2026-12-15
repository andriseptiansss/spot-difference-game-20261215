// The three pictures and where they differ. Each scene is drawn twice from
// the same code; the right-hand copy flips the small things listed in
// DIFFERENCES, and nothing else. Coordinates are panel space, 596x560.

import {
  rect, roundRect, circle, ellipse, poly, line, skyGradient, cloud,
  pineTree, star, windowPane, bunting, gull, waves,
} from './draw.js';

// x, y: centre of the changed thing. r: how close a click must land.
// label: named on the win screen, so a missed one still teaches something.
export const DIFFERENCES = [
  [
    { x: 532, y: 88, r: 40, label: 'the lighthouse flag changed colour' },
    { x: 338, y: 352, r: 44, label: 'the big sail lost its red stripe' },
    { x: 302, y: 100, r: 36, label: 'one gull flew off' },
    { x: 452, y: 430, r: 38, label: 'a buoy appeared in the water' },
    { x: 76, y: 288, r: 38, label: 'the house window went dark' },
  ],
  [
    { x: 208, y: 155, r: 38, label: 'one lantern changed colour' },
    { x: 118, y: 318, r: 48, label: 'the left awning lost its stripes' },
    { x: 300, y: 494, r: 40, label: 'the cat swapped its scarf' },
    { x: 472, y: 428, r: 42, label: 'oranges became apples' },
    { x: 298, y: 214, r: 40, label: 'the shop sign changed its picture' },
    { x: 522, y: 72, r: 40, label: 'the moon thinned to a crescent' },
  ],
  [
    { x: 338, y: 198, r: 40, label: 'a puff of chimney smoke is missing' },
    { x: 238, y: 344, r: 40, label: 'the cabin curtain slid across' },
    { x: 506, y: 212, r: 38, label: 'the tall pine lost its star' },
    { x: 504, y: 512, r: 38, label: 'the fox tail lost its white tip' },
    { x: 92, y: 498, r: 30, label: 'the big mushroom lost its spots' },
    { x: 128, y: 452, r: 28, label: 'a fence plank went missing' },
    { x: 428, y: 82, r: 36, label: 'one bright star went out' },
  ],
];

function drawHarbor(ctx, right) {
  skyGradient(ctx, 596, 560, '#7ec8e3', '#dff3f7');
  // Sun with rays, top left.
  ctx.save();
  ctx.strokeStyle = '#ffb703';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(92 + Math.cos(a) * 48, 82 + Math.sin(a) * 48);
    ctx.lineTo(92 + Math.cos(a) * 62, 82 + Math.sin(a) * 62);
    ctx.stroke();
  }
  ctx.restore();
  circle(ctx, 92, 82, 38, '#ffd166');
  circle(ctx, 92, 82, 30, '#ffe29a');
  cloud(ctx, 212, 54, 0.8, '#ffffff');
  cloud(ctx, 438, 46, 0.65, '#ffffff');
  cloud(ctx, 150, 150, 0.55, '#f4fbff');
  // Gulls. The middle one is difference 3.
  gull(ctx, 196, 128, 1, '#33566e');
  if (!right) gull(ctx, 302, 100, 1.1, '#33566e');
  gull(ctx, 398, 142, 0.9, '#33566e');
  gull(ctx, 470, 108, 0.75, '#33566e');

  // Far hills and the sea.
  poly(ctx, [[0, 332], [120, 282], [250, 332]], '#8fb8a8');
  poly(ctx, [[180, 332], [330, 272], [470, 332]], '#7aa892');
  rect(ctx, 0, 330, 596, 142, '#2e86ab');
  rect(ctx, 0, 330, 596, 10, '#57a8c4');
  waves(ctx, 8, 366, 580, 4, 'rgba(255,255,255,0.5)');

  // Houses on the left shore.
  rect(ctx, 14, 262, 118, 96, '#f4e3c1');
  poly(ctx, [[6, 264], [73, 216], [140, 264]], '#c8553d');
  rect(ctx, 108, 232, 14, 30, '#9c6644');
  windowPane(ctx, 58, 270, 36, 36, !right);
  rect(ctx, 92, 306, 30, 52, '#7f5539');
  circle(ctx, 116, 334, 3, '#ffd166');
  rect(ctx, 132, 286, 84, 72, '#dce9f5');
  poly(ctx, [[126, 288], [174, 250], [222, 288]], '#38618c');
  windowPane(ctx, 152, 300, 30, 30, true);
  rect(ctx, 0, 354, 232, 14, '#b08968');

  // Lighthouse on its rocks, right side. The flag is difference 1.
  poly(ctx, [[452, 360], [596, 360], [596, 404], [470, 404]], '#6c757d');
  poly(ctx, [[486, 368], [520, 338], [556, 368]], '#868e96');
  poly(ctx, [[500, 344], [508, 196], [540, 196], [548, 344]], '#f8f9fa');
  poly(ctx, [[504, 306], [544, 306], [546, 338], [502, 338]], '#e63946');
  poly(ctx, [[507, 246], [541, 246], [543, 276], [505, 276]], '#e63946');
  rect(ctx, 502, 176, 44, 22, '#343a40');
  rect(ctx, 512, 180, 24, 15, '#ffd166');
  poly(ctx, [[498, 178], [524, 152], [550, 178]], '#343a40');
  line(ctx, 524, 152, 524, 76, '#343a40', 4);
  poly(ctx, [[524, 78], [562, 88], [524, 100]], right ? '#4361ee' : '#e63946');
  windowPane(ctx, 514, 282, 20, 24, true);

  // The big boat. Its sail stripe is difference 2.
  line(ctx, 330, 300, 330, 428, '#5b4636', 6);
  poly(ctx, [[338, 308], [338, 408], [404, 408]], '#ffffff');
  if (!right) poly(ctx, [[338, 348], [338, 374], [372, 374]], '#e63946');
  poly(ctx, [[322, 322], [322, 408], [268, 408]], '#f1fa8c');
  poly(ctx, [[246, 414], [428, 414], [398, 452], [276, 452]], '#9c6644');
  rect(ctx, 246, 408, 182, 10, '#7f5539');
  circle(ctx, 306, 432, 9, '#ffd166');
  circle(ctx, 344, 432, 9, '#ffd166');
  circle(ctx, 382, 432, 9, '#ffd166');
  poly(ctx, [[330, 300], [356, 307], [330, 314]], '#ffb703');

  // A small rowing boat, left.
  poly(ctx, [[52, 424], [168, 424], [146, 450], [74, 450]], '#38618c');
  rect(ctx, 52, 418, 116, 9, '#2b4c6f');
  line(ctx, 96, 420, 70, 392, '#9c6644', 5);
  line(ctx, 128, 420, 154, 394, '#9c6644', 5);
  circle(ctx, 112, 406, 13, '#f2c094');
  poly(ctx, [[98, 420], [126, 420], [120, 398], [104, 398]], '#e63946');

  // The buoy that only the right picture has: difference 4.
  if (right) {
    poly(ctx, [[436, 448], [452, 410], [468, 448]], '#e63946');
    rect(ctx, 442, 430, 20, 8, '#ffffff');
    circle(ctx, 452, 406, 6, '#ffd166');
    ellipse(ctx, 452, 452, 26, 6, 'rgba(255,255,255,0.45)');
  }

  // Dock planks, crates and barrels along the bottom.
  rect(ctx, 0, 472, 596, 88, '#a98467');
  for (let x = 0; x < 596; x += 52) line(ctx, x, 472, x, 560, '#8a6a4f', 3);
  rect(ctx, 0, 472, 596, 8, '#8a6a4f');
  for (const [x, y] of [[36, 492], [92, 492], [64, 448]]) {
    rect(ctx, x, y, 52, 44, '#c69c6d');
    line(ctx, x, y, x + 52, y + 44, '#9c7648', 4);
    line(ctx, x + 52, y, x, y + 44, '#9c7648', 4);
    ctx.strokeStyle = '#9c7648';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, 52, 44);
  }
  for (const x of [452, 506]) {
    roundRect(ctx, x, 488, 44, 56, 8, '#7f5539');
    rect(ctx, x, 502, 44, 7, '#5b4636');
    rect(ctx, x, 526, 44, 7, '#5b4636');
  }
  // Coiled rope and a resting gull on a post.
  ctx.beginPath();
  ctx.arc(268, 516, 26, 0, Math.PI * 2);
  ctx.strokeStyle = '#d9c29a';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(268, 516, 14, 0, Math.PI * 2);
  ctx.stroke();
  rect(ctx, 356, 486, 12, 58, '#7f5539');
  ellipse(ctx, 362, 478, 20, 13, '#f8f9fa');
  circle(ctx, 380, 468, 9, '#f8f9fa');
  poly(ctx, [[388, 468], [400, 471], [388, 474]], '#ffb703');
  circle(ctx, 382, 466, 2, '#212529');
  bunting(ctx, 14, 196, 220, 232, 26, ['#e63946', '#ffb703', '#2a9d8f', '#4361ee'], 7);
}

const LANTERNS = [70, 138, 208, 278, 348, 418, 488];
function lanternY(x) {
  // Matches the quadratic string the lanterns hang from.
  const t = x / 596;
  return (1 - t) * (1 - t) * 96 + 2 * (1 - t) * t * 190 + t * t * 96;
}

function drawMarket(ctx, right) {
  skyGradient(ctx, 596, 560, '#3d348b', '#f7a072');
  // Stars and the moon. The moon is difference 6.
  for (const [x, y] of [[40, 40], [120, 78], [210, 34], [330, 58], [420, 30], [470, 96], [90, 120]]) {
    star(ctx, x, y, 5, '#ffe9b8');
  }
  circle(ctx, 522, 72, 30, '#ffe9b8');
  if (right) circle(ctx, 538, 62, 26, '#4a3f8f');

  // Back row of buildings.
  const blocks = [
    [0, 168, 128, 252, '#6d597a'], [128, 138, 118, 282, '#7f5539'],
    [246, 158, 112, 262, '#5e548e'], [358, 132, 118, 288, '#8a5a44'],
    [476, 162, 120, 258, '#6d597a'],
  ];
  for (const [x, y, w, h, colour] of blocks) {
    rect(ctx, x, y, w, h, colour);
    rect(ctx, x, y, w, 10, 'rgba(0,0,0,0.25)');
  }
  for (const [x, y] of [[26, 196], [76, 196], [26, 262], [154, 172], [198, 172], [154, 240],
    [386, 168], [430, 168], [386, 236], [502, 192], [548, 192], [502, 260]]) {
    windowPane(ctx, x, y, 28, 34, (x + y) % 3 !== 0);
  }

  // The hanging shop sign. Its picture is difference 5.
  line(ctx, 298, 158, 298, 182, '#2b2118', 4);
  roundRect(ctx, 262, 182, 72, 64, 8, '#f4e3c1');
  ctx.strokeStyle = '#7f5539';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(262, 182, 72, 64, 8);
  ctx.stroke();
  if (right) {
    star(ctx, 298, 214, 22, '#e63946');
  } else {
    ellipse(ctx, 292, 214, 24, 13, '#2a9d8f');
    poly(ctx, [[312, 214], [330, 200], [330, 228]], '#2a9d8f');
    circle(ctx, 280, 210, 3, '#ffffff');
  }

  // Lantern string. The third lantern is difference 1.
  ctx.beginPath();
  ctx.moveTo(0, 96);
  ctx.quadraticCurveTo(298, 190, 596, 96);
  ctx.strokeStyle = 'rgba(20,16,30,0.7)';
  ctx.lineWidth = 3;
  ctx.stroke();
  LANTERNS.forEach((x, i) => {
    const y = lanternY(x);
    line(ctx, x, y - 14, x, y, 'rgba(20,16,30,0.7)', 2);
    let colour = ['#ffb703', '#ff7b54', '#ffd166', '#ff7b54', '#ffb703', '#ffd166', '#ff7b54'][i];
    if (i === 2 && right) colour = '#2ec4b6';
    ellipse(ctx, x, y + 16, 17, 20, colour);
    rect(ctx, x - 8, y - 6, 16, 6, '#7f5539');
    rect(ctx, x - 8, y + 34, 16, 6, '#7f5539');
    ctx.save();
    ctx.globalAlpha = 0.16;
    circle(ctx, x, y + 16, 34, colour);
    ctx.restore();
  });

  // Street.
  rect(ctx, 0, 420, 596, 140, '#4a4038');
  for (let row = 0; row < 4; row += 1) {
    for (let x = (row % 2) * 36; x < 596; x += 72) {
      ellipse(ctx, x + 32, 446 + row * 30, 30, 11, '#5a4f44');
    }
  }

  // Left stall. Its awning stripes are difference 2.
  rect(ctx, 34, 356, 10, 118, '#5b4636');
  rect(ctx, 192, 356, 10, 118, '#5b4636');
  rect(ctx, 24, 430, 188, 16, '#7f5539');
  rect(ctx, 24, 446, 188, 34, '#6b4a2f');
  poly(ctx, [[14, 356], [222, 356], [196, 300], [40, 300]], '#e63946');
  if (!right) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(14, 356); ctx.lineTo(222, 356); ctx.lineTo(196, 300); ctx.lineTo(40, 300);
    ctx.closePath();
    ctx.clip();
    for (let x = 34; x < 222; x += 36) rect(ctx, x, 296, 17, 64, '#f8f9fa');
    ctx.restore();
  }
  for (let i = 0; i < 6; i += 1) circle(ctx, 52 + i * 28, 420, 13, i % 2 ? '#ffb703' : '#f77f00');
  for (let i = 0; i < 5; i += 1) circle(ctx, 66 + i * 28, 400, 12, '#ffd166');

  // Right stall. Its fruit is difference 4.
  rect(ctx, 392, 356, 10, 118, '#5b4636');
  rect(ctx, 552, 356, 10, 118, '#5b4636');
  rect(ctx, 382, 430, 188, 16, '#7f5539');
  rect(ctx, 382, 446, 188, 34, '#6b4a2f');
  poly(ctx, [[372, 356], [580, 356], [554, 300], [398, 300]], '#2a9d8f');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(372, 356); ctx.lineTo(580, 356); ctx.lineTo(554, 300); ctx.lineTo(398, 300);
  ctx.closePath();
  ctx.clip();
  for (let x = 392; x < 580; x += 36) rect(ctx, x, 296, 17, 64, '#f8f9fa');
  ctx.restore();
  rect(ctx, 420, 414, 104, 20, '#9c7648');
  for (let i = 0; i < 5; i += 1) {
    circle(ctx, 436 + i * 19, 412, 11, right ? '#d90429' : '#f77f00');
    if (right) ellipse(ctx, 440 + i * 19, 400, 6, 3, '#2a9d8f');
  }
  for (let i = 0; i < 4; i += 1) circle(ctx, 446 + i * 19, 394, 10, right ? '#ef233c' : '#fb8500');

  // Crates and sacks between the stalls.
  rect(ctx, 232, 452, 56, 42, '#c69c6d');
  line(ctx, 232, 452, 288, 494, '#9c7648', 4);
  line(ctx, 288, 452, 232, 494, '#9c7648', 4);
  ellipse(ctx, 330, 486, 30, 24, '#b08968');
  ellipse(ctx, 330, 468, 16, 12, '#c9a37e');

  // The cat, sitting centre front. Its scarf is difference 3.
  ellipse(ctx, 300, 516, 34, 30, '#343a40');
  circle(ctx, 300, 472, 24, '#343a40');
  poly(ctx, [[280, 458], [284, 436], [298, 452]], '#343a40');
  poly(ctx, [[320, 458], [316, 436], [302, 452]], '#343a40');
  poly(ctx, [[284, 454], [287, 444], [294, 452]], '#ff8fa3');
  poly(ctx, [[316, 454], [313, 444], [306, 452]], '#ff8fa3');
  circle(ctx, 291, 470, 4, '#ffd166');
  circle(ctx, 309, 470, 4, '#ffd166');
  poly(ctx, [[296, 480], [304, 480], [300, 485]], '#ff8fa3');
  ctx.beginPath();
  ctx.arc(338, 522, 26, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = '#343a40';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.stroke();
  roundRect(ctx, 276, 490, 48, 13, 6, right ? '#4361ee' : '#e63946');
  rect(ctx, 312, 500, 12, 26, right ? '#4361ee' : '#e63946');

  // A bicycle leaning at the right edge.
  ctx.strokeStyle = '#ced4da';
  ctx.lineWidth = 4;
  for (const x of [452, 534]) {
    ctx.beginPath();
    ctx.arc(x, 522, 27, 0, Math.PI * 2);
    ctx.stroke();
  }
  line(ctx, 452, 522, 492, 478, '#e63946', 5);
  line(ctx, 492, 478, 534, 522, '#e63946', 5);
  line(ctx, 492, 478, 486, 522, '#e63946', 5);
  line(ctx, 486, 522, 452, 522, '#e63946', 5);
  line(ctx, 492, 478, 528, 474, '#e63946', 5);
  line(ctx, 528, 474, 534, 522, '#ced4da', 4);
  line(ctx, 518, 466, 542, 466, '#ced4da', 5);
  rect(ctx, 478, 468, 26, 8, '#5b4636');
}

function drawCabin(ctx, right) {
  skyGradient(ctx, 596, 560, '#14213d', '#3a5a80');
  // Stars. The bright one is difference 7.
  const stars = [[36, 52], [96, 30], [168, 66], [250, 36], [330, 74], [384, 40], [478, 58], [548, 36], [560, 120], [60, 128]];
  for (const [x, y] of stars) star(ctx, x, y, 4, '#dbe7ff');
  if (!right) star(ctx, 428, 82, 9, '#ffe9b8');
  circle(ctx, 84, 84, 26, '#f1faee');
  circle(ctx, 96, 76, 22, '#1b2c4f');

  // Mountains and a back row of pines.
  poly(ctx, [[0, 300], [150, 168], [300, 300]], '#2c4a73');
  poly(ctx, [[118, 204], [150, 168], [184, 204], [164, 196], [150, 210], [136, 196]], '#e9f2fb');
  poly(ctx, [[250, 300], [420, 150], [596, 300]], '#24406a');
  poly(ctx, [[386, 186], [420, 150], [456, 186], [436, 178], [420, 194], [404, 178]], '#e9f2fb');
  for (const [x, h] of [[30, 150], [76, 118], [430, 132], [470, 104], [556, 146]]) {
    pineTree(ctx, x, 356, h, '#4a3525', '#1d4a38');
  }

  // Snow ground and a frozen pond.
  rect(ctx, 0, 420, 596, 140, '#e9f2fb');
  ellipse(ctx, 150, 452, 190, 34, '#f7fbff');
  ellipse(ctx, 470, 470, 150, 40, '#bcd9ea');
  ellipse(ctx, 470, 464, 128, 30, '#cfe8f5');
  line(ctx, 402, 466, 520, 458, 'rgba(255,255,255,0.8)', 3);
  line(ctx, 430, 482, 540, 476, 'rgba(255,255,255,0.7)', 3);

  // The cabin. Chimney smoke is difference 1, the curtain difference 2.
  rect(ctx, 176, 322, 210, 122, '#7f5539');
  for (let y = 338; y < 444; y += 18) line(ctx, 176, y, 386, y, '#6b4a2f', 3);
  poly(ctx, [[156, 326], [281, 238], [406, 326]], '#5b4636');
  poly(ctx, [[156, 326], [281, 238], [406, 326], [386, 326], [281, 256], [176, 326]], '#f7fbff');
  rect(ctx, 322, 246, 30, 52, '#8d6e63');
  rect(ctx, 318, 240, 38, 10, '#6d4c41');
  circle(ctx, 337, 222, 13, 'rgba(240,246,252,0.9)');
  circle(ctx, 350, 202, 17, 'rgba(240,246,252,0.75)');
  if (!right) circle(ctx, 338, 178, 21, 'rgba(240,246,252,0.55)');
  // Window with a curtain that slides.
  rect(ctx, 204, 314, 68, 60, '#4a3525');
  rect(ctx, 210, 320, 56, 48, '#ffd166');
  rect(ctx, right ? 238 : 210, 320, 28, 48, '#c8553d');
  line(ctx, 238, 320, 238, 368, '#4a3525', 4);
  ctx.save();
  ctx.globalAlpha = 0.16;
  circle(ctx, 238, 344, 58, '#ffd166');
  ctx.restore();
  // Door, wreath and porch light.
  rect(ctx, 306, 348, 52, 96, '#5b4636');
  circle(ctx, 332, 382, 16, '#2a9d5c');
  circle(ctx, 332, 382, 9, '#5b4636');
  circle(ctx, 322, 372, 4, '#e63946');
  circle(ctx, 342, 372, 4, '#e63946');
  circle(ctx, 332, 394, 4, '#ffb703');
  circle(ctx, 348, 396, 3, '#ffd166');
  circle(ctx, 298, 340, 7, '#ffd166');
  ctx.save();
  ctx.globalAlpha = 0.18;
  circle(ctx, 298, 340, 30, '#ffd166');
  ctx.restore();
  // Wood pile.
  for (const [x, y] of [[402, 420], [430, 420], [416, 398]]) {
    circle(ctx, x, y, 14, '#c69c6d');
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.strokeStyle = '#9c7648';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // The tall decorated pine. Its star is difference 3.
  pineTree(ctx, 506, 440, 250, '#4a3525', '#1e5c40');
  if (!right) star(ctx, 506, 212, 13, '#ffd166');
  const lights = [[486, 300, '#e63946'], [522, 316, '#ffb703'], [500, 344, '#4cc9f0'],
    [528, 366, '#e63946'], [478, 372, '#ffb703'], [506, 396, '#ff8fa3'], [486, 420, '#4cc9f0']];
  for (const [x, y, colour] of lights) {
    circle(ctx, x, y, 6, colour);
    ctx.save();
    ctx.globalAlpha = 0.2;
    circle(ctx, x, y, 14, colour);
    ctx.restore();
  }

  // Fence across the front. One plank is difference 6.
  line(ctx, 0, 448, 250, 448, '#8a6a4f', 6);
  line(ctx, 0, 472, 250, 472, '#8a6a4f', 6);
  for (let x = 16; x <= 240; x += 28) {
    if (right && x === 128) continue;
    poly(ctx, [[x - 8, 484], [x - 8, 436], [x, 426], [x + 8, 436], [x + 8, 484]], '#a98467');
  }

  // Mushrooms, bottom left. The big one's spots are difference 5.
  rect(ctx, 84, 500, 16, 34, '#f1e3d3');
  poly(ctx, [[56, 504], [92, 466], [128, 504]], '#d90429');
  if (!right) {
    circle(ctx, 78, 490, 6, '#ffffff');
    circle(ctx, 102, 486, 5, '#ffffff');
    circle(ctx, 92, 476, 4, '#ffffff');
  }
  rect(ctx, 140, 518, 11, 22, '#f1e3d3');
  poly(ctx, [[122, 522], [146, 496], [170, 522]], '#e63946');
  circle(ctx, 142, 512, 4, '#ffffff');

  // The fox, bottom right. Its tail tip is difference 4.
  ellipse(ctx, 462, 508, 42, 26, '#e76f51');
  circle(ctx, 424, 486, 22, '#e76f51');
  poly(ctx, [[408, 472], [410, 448], [426, 464]], '#e76f51');
  poly(ctx, [[436, 466], [446, 446], [448, 470]], '#e76f51');
  poly(ctx, [[404, 492], [386, 500], [406, 504]], '#f4e3c1');
  circle(ctx, 420, 484, 3.5, '#212529');
  circle(ctx, 388, 499, 4, '#212529');
  rect(ctx, 438, 524, 10, 24, '#c8553d');
  rect(ctx, 478, 524, 10, 24, '#c8553d');
  ctx.beginPath();
  ctx.arc(508, 500, 30, Math.PI * 0.55, Math.PI * 1.45);
  ctx.strokeStyle = '#e76f51';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.stroke();
  if (!right) circle(ctx, 504, 512, 13, '#f7fbff');

  // Footprints in the snow.
  for (const [x, y] of [[300, 500], [330, 518], [362, 504], [392, 522]]) {
    ellipse(ctx, x, y, 9, 5, '#c9ddef');
  }
}

const SCENES = [drawHarbor, drawMarket, drawCabin];

/** Draw one panel of `level` (0-based); `right` draws the changed copy. */
export function drawScene(ctx, level, right) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 596, 560);
  ctx.clip();
  SCENES[level](ctx, right);
  ctx.restore();
}
