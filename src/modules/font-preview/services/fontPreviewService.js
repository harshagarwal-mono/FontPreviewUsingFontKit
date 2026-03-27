/**
 * FontPreviewService
 *
 * Singleton service that wraps the Electron fontAPI exposed via preload.
 * Follows the same pattern as DesktopConnectionService in mtconnect-ui.
 */

const fontAPI =
  typeof window !== 'undefined' ? window.fontAPI : undefined;

class FontPreviewService {
  static instance = null;

  static getInstance() {
    this.instance ??= new FontPreviewService();
    return this.instance;
  }

  /**
   * Generate a glyph-level preview for a given font + sentence.
   * @param {{ fontPath: string, styleIndex?: number, sentence: string, useFallback?: boolean }} options
   * @returns {Promise<{ unitsPerEm: number, glyphs: Array<{ advanceWidth: number, path: string }>, usedFallback: boolean } | null>}
   */
  async generatePreview(options) {
    return fontAPI?.generatePreview?.(options) ?? null;
  }

  /**
   * Fetch metadata for one font face (cached in main process).
   * @param {string} fontPath
   * @param {number} [styleIndex]
   * @returns {Promise<object | null>}
   */
  async getFontInfo(fontPath, styleIndex) {
    return fontAPI?.getFontInfo?.(fontPath, styleIndex) ?? null;
  }
}

export const fontPreviewService = FontPreviewService.getInstance();
