const fontkit = require("fontkit");
const path = require("path");

function loadFont(fontPath, styleIndex, psName) {
  const file = fontkit.openSync(fontPath);

  if (file.fonts) {
    if (psName) {
      const found = file.fonts.find((f) => f.postscriptName === psName);
      if (found) return found;
    }
    if (typeof styleIndex === "number" && styleIndex < file.fonts.length) {
      return file.fonts[styleIndex];
    }
    return file.fonts[0];
  }

  return file;
}

function getGlyphs(font, sentence) {
  const glyphs = font.glyphsForString(sentence);
  return glyphs.map((glyph) => ({
    advanceWidth: glyph.advanceWidth,
    path: glyph.path.toSVG(),
  }));
}

function generateRandomGlyphs(font, length) {
  const result = [];
  const maxAttempts = length * 10;
  let attempts = 0;

  while (result.length < length && attempts < maxAttempts) {
    attempts++;
    const randomId = Math.floor(Math.random() * font.numGlyphs);
    const glyph = font.getGlyph(randomId);
    if (!glyph || !glyph.path) continue;

    result.push({
      advanceWidth: glyph.advanceWidth,
      path: glyph.path.toSVG(),
    });
  }

  return result;
}

const fontInfoCache = new Map();
const fallbackCache = new Map();

function getCacheKey(fontPath, styleIndex) {
  return `${fontPath}::${styleIndex ?? 0}`;
}

/** Metadata for UI labels only (FontCard). `fontPath` must be absolute. */
function getFontInfo(fontPath, styleIndex) {
  const key = getCacheKey(fontPath, styleIndex);
  if (fontInfoCache.has(key)) return fontInfoCache.get(key);

  const font = loadFont(fontPath, styleIndex);
  const ext = path.extname(fontPath).toLowerCase();
  const info = {
    format: ext.replace(".", "").toUpperCase(),
    postscriptName: font.postscriptName,
    familyName: font.familyName,
    subfamilyName: font.subfamilyName || "",
    numGlyphs: font.numGlyphs,
  };
  fontInfoCache.set(key, info);
  return info;
}

/** Minimal payload for canvas. `fontPath` must be absolute. */
function generatePreview({
  fontPath,
  psName,
  styleIndex,
  sentence,
  useFallback,
}) {
  const font = loadFont(fontPath, styleIndex, psName);
  const characters = [...sentence];
  const unsupported = characters.some(
    (char) => !font.hasGlyphForCodePoint(char.codePointAt(0)),
  );

  let glyphs;
  let usedFallback = false;

  if (useFallback && unsupported) {
    const key = getCacheKey(fontPath, styleIndex);
    if (fallbackCache.has(key)) {
      glyphs = fallbackCache.get(key);
    } else {
      glyphs = generateRandomGlyphs(font, characters.length);
      fallbackCache.set(key, glyphs);
    }
    usedFallback = true;
  } else {
    glyphs = getGlyphs(font, sentence);
  }

  return {
    unitsPerEm: font.unitsPerEm,
    glyphs,
    usedFallback,
  };
}

module.exports = { generatePreview, getFontInfo };
