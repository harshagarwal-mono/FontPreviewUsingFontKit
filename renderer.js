/**
 * This file is loaded via the <script> tag in the index.html file and will
 * be executed in the renderer process for that window. No Node.js APIs are
 * available in this process because `nodeIntegration` is turned off and
 * `contextIsolation` is turned on. Use the contextBridge API in `preload.js`
 * to expose Node.js functionality from the main process.
 */
function renderToCanvas(ctx, preview, fontSize) {
  const scale = fontSize / preview.fontInfo.unitsPerEm;
  let x = 0;

  preview.glyphs.forEach(glyph => {
    const path = new Path2D(glyph.path);

    ctx.save();
    ctx.translate(x, 100);
    ctx.scale(scale, -scale);
    ctx.fill(path);
    ctx.restore();

    x += glyph.advanceWidth * scale;
  });
}

async function showPreview() {
  const preview = await window.fontAPI.generatePreview({
    fontPath: "/Users/agarwalh/Downloads/Aclonica-Regular.ttf",
    styleIndex: 0,
    sentence: "trying out a text",
    useFallback: true
  });

  const canvas = document.getElementById("draw");
  const ctx = canvas.getContext("2d");

  renderToCanvas(ctx, preview, 60);
}

showPreview();