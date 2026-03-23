/**
 * Render fontkit glyph outlines to an HTML canvas.
 *
 * Each glyph's `path` is an SVG path-data string; we build a Path2D from it,
 * scale from font units → CSS pixels (retina-aware), and fill.
 */
export function renderGlyphsToCanvas(canvas, preview, fontSize) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const scale = fontSize / preview.fontInfo.unitsPerEm;

  let totalWidth = 0;
  preview.glyphs.forEach((g) => (totalWidth += g.advanceWidth * scale));

  const padding = 20;
  const drawWidth = Math.max(totalWidth + padding * 2, 200);
  const drawHeight = fontSize * 1.8;

  canvas.width = drawWidth * dpr;
  canvas.height = drawHeight * dpr;
  canvas.style.width = `${drawWidth}px`;
  canvas.style.height = `${drawHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, drawWidth, drawHeight);

  const baseline = drawHeight * 0.65;
  let x = padding;

  preview.glyphs.forEach((glyph) => {
    const path = new Path2D(glyph.path);
    ctx.save();
    ctx.translate(x, baseline);
    ctx.scale(scale, -scale);
    ctx.fillStyle = 'var(--mtc-font-preview-fill, #1a1a2e)';
    ctx.fill(path);
    ctx.restore();
    x += glyph.advanceWidth * scale;
  });
}
