// Empty
const fontkit = require("fontkit");

/**
 * Load a font (TTF/OTF/TTC)
 * styleIndex takes priority over psName
 */
function loadFont(fontPath, styleIndex, psName) {
  const file = fontkit.openSync(fontPath);

  // TTC case
  if (file.fonts) {
    if (typeof styleIndex === "number") {
      return fontkit.openSync(fontPath, styleIndex);
    }

    if (psName) {
      const found = file.fonts.find(
        f => f.postscriptName === psName
      );
      if (found) return found;
    }

    return file.fonts[0];
  }

  return file;
}

/**
 * Generate random glyph sequence (no original characters used)
 */
function generateRandomGlyphs(font, length) {
  const result = [];

  for (let i = 0; i < length; i++) {
    const randomId = Math.floor(Math.random() * font.numGlyphs);
    const glyph = font.getGlyph(randomId);

    result.push({
      id: glyph.id,
      advanceWidth: glyph.advanceWidth,
      path: glyph.path.toPathData()
    });
  }

  return result;
}

/**
 * Convert sentence → glyph data
 */
function getGlyphs(font, sentence) {
  const glyphs = font.glyphsForString(sentence);

  return glyphs.map(glyph => ({
    id: glyph.id,
    advanceWidth: glyph.advanceWidth,
    path: glyph.path.toSVG()
  }));
}

/**
 * MAIN API
 */
function generatePreview({
  fontPath,
  psName,
  styleIndex,
  sentence,
  useFallback
}) {
  const font = loadFont(fontPath, styleIndex, psName);

  const characters = [...sentence];

  const unsupported = characters.some(char =>
    !font.hasGlyphForCodePoint(char.codePointAt(0))
  );

  let glyphs;
  let usedFallback = false;

  if (useFallback && unsupported) {
    glyphs = generateRandomGlyphs(font, characters.length);
    usedFallback = true;
  } else {
    glyphs = getGlyphs(font, sentence);
  }

  return {
    fontInfo: {
      postscriptName: font.postscriptName,
      familyName: font.familyName,
      unitsPerEm: font.unitsPerEm
    },
    glyphs,
    usedFallback
  };
}

module.exports = {
  generatePreview
};