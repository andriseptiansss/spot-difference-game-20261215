// Small canvas drawing helpers shared by the three scenes. Everything is
// drawn with paths and flat colour, so the game ships no image files.

export function rect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function circle(ctx, x, y, r, colour) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function poly(ctx, points, colour) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function skyGradient(ctx, w, h, top, bottom) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

export function cloud(ctx, x, y, scale, colour) {
  ellipse(ctx, x, y, 46 * scale, 17 * scale, colour);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 30 * scale, 13 * scale, colour);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 32 * scale, 14 * scale, colour);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 28 * scale, 15 * scale, colour);
}

export function pineTree(ctx, x, groundY, height, trunk, leaves) {
  rect(ctx, x - 5, groundY - height * 0.16, 10, height * 0.16, trunk);
  const tiers = 4;
  for (let i = 0; i < tiers; i += 1) {
    const tierY = groundY - height * 0.12 - (height * 0.82 * i) / tiers;
    const half = (height * 0.30) * (1 - i * 0.20);
    poly(ctx, [[x - half, tierY], [x + half, tierY], [x, tierY - height * 0.34]], leaves);
  }
}

export function star(ctx, x, y, r, colour) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}

export function windowPane(ctx, x, y, w, h, lit) {
  rect(ctx, x - 3, y - 3, w + 6, h + 6, '#5b4636');
  rect(ctx, x, y, w, h, lit ? '#ffd166' : '#33566e');
  line(ctx, x + w / 2, y, x + w / 2, y + h, '#5b4636', 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, '#5b4636', 3);
  if (lit) {
    ctx.save();
    ctx.globalAlpha = 0.18;
    circle(ctx, x + w / 2, y + h / 2, w * 1.1, '#ffd166');
    ctx.restore();
  }
}

export function bunting(ctx, x1, y1, x2, y2, sag, colours, flags) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(30,30,40,0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < flags; i += 1) {
    const t = (i + 0.5) / flags;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(ctx, [[px - 9, py], [px + 9, py], [px, py + 20]], colours[i % colours.length]);
  }
}

export function gull(ctx, x, y, scale, colour) {
  ctx.beginPath();
  ctx.arc(x - 11 * scale, y, 11 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 11 * scale, y, 11 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function waves(ctx, x, y, w, rows, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let row = 0; row < rows; row += 1) {
    const wy = y + row * 26;
    for (let wx = x + (row % 2) * 34; wx < x + w - 30; wx += 68) {
      ctx.beginPath();
      ctx.arc(wx + 15, wy, 15, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
  }
}
