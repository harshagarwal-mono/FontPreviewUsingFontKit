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
   * Fetch the list of available fonts from the main process.
   * @returns {Promise<Array>} Array of font metadata objects
   */
  async listFonts() {
    return fontAPI?.listFonts?.() ?? [];
  }

  /**
   * Generate a glyph-level preview for a given font + sentence.
   * @param {{ fontPath: string, styleIndex?: number, sentence: string, useFallback?: boolean }} options
   * @returns {Promise<{ fontInfo: object, glyphs: Array, usedFallback: boolean } | null>}
   */
  async generatePreview(options) {
    return fontAPI?.generatePreview?.(options) ?? null;
  }
}

export const fontPreviewService = FontPreviewService.getInstance();
