const fontkit = require("fontkit");
const fs = require("fs");
const path = require("path");

const FONT_EXTENSIONS = [".ttf", ".otf", ".ttc", ".woff", ".woff2"];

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

/**
 * Scan directories for font files and return metadata for each face.
 */
function listFonts(dirs) {
  const results = [];

  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir);
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (!FONT_EXTENSIONS.includes(ext)) continue;

      const fullPath = path.join(dir, file);
      try {
        const opened = fontkit.openSync(fullPath);

        if (opened.fonts) {
          opened.fonts.forEach((font, i) => {
            results.push({
              filePath: fullPath,
              fileName: file,
              format: ext.replace(".", "").toUpperCase(),
              styleIndex: i,
              postscriptName: font.postscriptName,
              familyName: font.familyName,
              subfamilyName: font.subfamilyName || "",
              numGlyphs: font.numGlyphs,
            });
          });
        } else {
          results.push({
            filePath: fullPath,
            fileName: file,
            format: ext.replace(".", "").toUpperCase(),
            styleIndex: null,
            postscriptName: opened.postscriptName,
            familyName: opened.familyName,
            subfamilyName: opened.subfamilyName || "",
            numGlyphs: opened.numGlyphs,
          });
        }
      } catch (e) {
        console.warn(`Skipping ${file}: ${e.message}`);
      }
    }
  }

  return results;
}

function getGlyphs(font, sentence) {
  const glyphs = font.glyphsForString(sentence);
  return glyphs.map((glyph) => ({
    id: glyph.id,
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
      id: glyph.id,
      advanceWidth: glyph.advanceWidth,
      path: glyph.path.toSVG(),
    });
  }

  return result;
}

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
    glyphs = generateRandomGlyphs(font, characters.length);
    usedFallback = true;
  } else {
    glyphs = getGlyphs(font, sentence);
  }

  return {
    fontInfo: {
      postscriptName: font.postscriptName,
      familyName: font.familyName,
      unitsPerEm: font.unitsPerEm,
    },
    glyphs,
    usedFallback,
  };
}

module.exports = { generatePreview, listFonts };
