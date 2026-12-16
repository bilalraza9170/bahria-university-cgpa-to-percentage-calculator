import { BU_BRACKETS, MAX_EQUIVALENCE_PCT } from "./brackets.js";

/**
 * Renders the piecewise linear y = mx + c curve on a high-DPI responsive canvas
 * and plots the student's active (CGPA, Percentage) coordinate in real time.
 */
export function drawEquivalenceGraph(canvas, activePoint = null) {
  if (!canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const width = rect.width;
  const height = rect.height;
  const padLeft = 42;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 32;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toX = (cgpa) => padLeft + (cgpa / 4.0) * plotW;
  const toY = (pct) => padTop + plotH - (pct / 100) * plotH;

  ctx.clearRect(0, 0, width, height);

  // 1. Background Grid & Axes Labels
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillStyle = "#64748b";

  // Horizontal grid lines (Percentage: 0, 25, 50, 75, 100)
  for (let p = 0; p <= 100; p += 25) {
    const y = toY(p);
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();

    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(`${p}%`, padLeft - 6, y);
  }

  // Vertical grid lines (CGPA: 0.0, 1.0, 2.0, 3.0, 4.0)
  for (let g = 0; g <= 4; g += 1) {
    const x = toX(g);
    ctx.beginPath();
    ctx.moveTo(x, padTop);
    ctx.lineTo(x, height - padBottom);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(g.toFixed(1), x, height - padBottom + 8);
  }

  // Axis Titles
  ctx.fillStyle = "#0f2c59";
  ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("CGPA (0.00 – 4.00)", padLeft + plotW / 2, height - 12);

  // 2. Draw Piecewise Line Segments (y = mx + c)
  ctx.strokeStyle = "#1d5d9b";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  BU_BRACKETS.forEach((b, idx) => {
    const startX = toX(b.minG);
    const startY = toY(b.minP);
    const endX = toX(b.maxG);
    const endY = toY(b.maxP);

    if (idx === 0) ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
  });
  ctx.stroke();

  // Draw bracket joint dots
  ctx.fillStyle = "#0f2c59";
  BU_BRACKETS.forEach((b) => {
    ctx.beginPath();
    ctx.arc(toX(b.maxG), toY(b.maxP), 3, 0, Math.PI * 2);
    ctx.fill();
  });

  // 3. Plot Active User Coordinate (Crosshair + Callout)
  if (activePoint && activePoint.cgpa >= 0 && activePoint.cgpa <= 4 && activePoint.pct >= 0 && activePoint.pct <= MAX_EQUIVALENCE_PCT) {
    const px = toX(activePoint.cgpa);
    const py = toY(activePoint.pct);

    // Dashed crosshair lines
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#e11d48";
    ctx.lineWidth = 1.2;

    ctx.beginPath();
    ctx.moveTo(padLeft, py);
    ctx.lineTo(px, py);
    ctx.moveTo(px, height - padBottom);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.restore();

    // Active Point Marker
    ctx.fillStyle = "#e11d48";
    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Coordinate Label Pill
    const label = `(${activePoint.cgpa.toFixed(2)}, ${activePoint.pct.toFixed(2)}%)`;
    ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
    const textW = ctx.measureText(label).width;
    const boxX = Math.min(width - padRight - textW - 10, Math.max(padLeft + 4, px - textW / 2 - 5));
    const boxY = Math.max(padTop + 2, py - 24);

    ctx.fillStyle = "#0f2c59";
    ctx.fillRect(boxX, boxY, textW + 10, 18);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(label, boxX + 5, boxY + 9);
  }
}