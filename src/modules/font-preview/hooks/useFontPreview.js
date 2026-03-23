import { useState, useEffect, useCallback } from 'react';
import { fontPreviewService } from '@/modules/font-preview/services/fontPreviewService';

/**
 * Hook that fetches the list of available fonts from the Electron main process
 * and exposes a helper to generate a glyph preview for any font + sentence.
 */
export function useFontPreview() {
  const [fonts, setFonts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fontPreviewService.listFonts().then((list) => {
      if (!cancelled) {
        setFonts(list);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const generatePreview = useCallback((fontInfo, sentence) => {
    return fontPreviewService.generatePreview({
      fontPath: fontInfo.filePath,
      styleIndex: fontInfo.styleIndex,
      sentence,
      useFallback: true,
    });
  }, []);

  return { fonts, loading, generatePreview };
}
