import { useRef, useEffect } from 'react';
import { renderGlyphsToCanvas } from '@/modules/font-preview/utils/canvasRenderer';
import { fontPreviewService } from '@/modules/font-preview/services/fontPreviewService';
import styles from './FontCard.module.css';

const FontCard = ({ fontInfo, sampleText, fontSize }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!sampleText.trim()) {
      const ctx = canvas.getContext('2d');
      canvas.width = 200;
      canvas.height = 40;
      canvas.style.width = '200px';
      canvas.style.height = '40px';
      ctx.clearRect(0, 0, 200, 40);
      return;
    }

    let cancelled = false;

    fontPreviewService
      .generatePreview({
        fontPath: fontInfo.filePath,
        styleIndex: fontInfo.styleIndex,
        sentence: sampleText,
        useFallback: true,
      })
      .then((preview) => {
        if (!cancelled && preview) {
          renderGlyphsToCanvas(canvas, preview, fontSize);
        }
      })
      .catch((err) =>
        console.error(`Error rendering ${fontInfo.familyName}:`, err),
      );

    return () => {
      cancelled = true;
    };
  }, [fontInfo, sampleText, fontSize]);

  return (
    <div className={styles.fontCard}>
      <div className={styles.fontCard__meta}>
        <div className={styles.fontCard__name}>
          {fontInfo.familyName}
          {fontInfo.subfamilyName && (
            <span className={styles.fontCard__subfamily}>
              {' '}{fontInfo.subfamilyName}
            </span>
          )}
        </div>
        <div className={styles.fontCard__details}>
          <span className={styles.fontCard__badgeFormat}>
            {fontInfo.format}
          </span>
          <span className={styles.fontCard__badgeGlyphs}>
            {fontInfo.numGlyphs} glyphs
          </span>
          <span className={styles.fontCard__ps}>
            {fontInfo.postscriptName}
          </span>
        </div>
      </div>
      <canvas ref={canvasRef} className={styles.fontCard__canvas} />
    </div>
  );
};

export default FontCard;
