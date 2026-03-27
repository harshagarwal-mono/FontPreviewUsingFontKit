import { useState, useEffect } from 'react';
import { fontPreviewService } from '@/modules/font-preview/services/fontPreviewService';
import FontCanvas from '@/modules/font-preview/components/FontCard/FontCanvas';
import styles from './FontCard.module.css';

/**
 * @param {object} props
 * @param {string} props.fontPath
 * @param {string} props.sampleText
 * @param {number} props.fontSize
 * @param {boolean} props.isDefault
 * @param {number} [props.styleIndex] Font face index (.ttc, etc.). Defaults to 0 when omitted or null.
 */
const FontCard = ({ fontPath, sampleText, fontSize, isDefault, styleIndex }) => {
  const styleIndexResolved = styleIndex ?? 0;
  const [fontMeta, setFontMeta] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fontPreviewService
      .getFontInfo(fontPath, styleIndexResolved)
      .then((info) => {
        if (!cancelled && info) setFontMeta(info);
      })
      .catch((err) => console.error(`getFontInfo ${fontPath}:`, err));

    return () => {
      cancelled = true;
    };
  }, [fontPath, styleIndexResolved]);

  useEffect(() => {
    if (!sampleText.trim()) {
      setPreview(null);
      return;
    }

    let cancelled = false;

    fontPreviewService
      .generatePreview({
        fontPath,
        styleIndex: styleIndexResolved,
        sentence: sampleText,
        useFallback: isDefault,
      })
      .then((p) => {
        if (!cancelled && p) setPreview(p);
      })
      .catch((err) =>
        console.error(
          `Error rendering ${fontMeta?.familyName ?? fontPath}:`,
          err,
        ),
      );

    return () => {
      cancelled = true;
    };
  }, [fontPath, styleIndexResolved, sampleText, isDefault]);

  const displayName = fontMeta?.familyName ?? '…';
  const subfamily = fontMeta?.subfamilyName;
  const format = fontMeta?.format ?? '—';
  const numGlyphs = fontMeta?.numGlyphs ?? '—';
  const ps = fontMeta?.postscriptName ?? '';

  return (
    <div className={styles.fontCard}>
      <div className={styles.fontCard__meta}>
        <div className={styles.fontCard__name}>
          {displayName}
          {subfamily && (
            <span className={styles.fontCard__subfamily}>
              {' '}
              {subfamily}
            </span>
          )}
        </div>
        <div className={styles.fontCard__details}>
          <span className={styles.fontCard__badgeFormat}>{format}</span>
          <span className={styles.fontCard__badgeGlyphs}>
            {numGlyphs} glyphs
          </span>
          <span className={styles.fontCard__ps}>{ps}</span>
        </div>
      </div>
      <FontCanvas preview={preview} fontSize={fontSize} />
    </div>
  );
};

export default FontCard;
