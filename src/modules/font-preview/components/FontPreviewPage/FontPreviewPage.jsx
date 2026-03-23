import { useState, useCallback } from 'react';
import { useFontPreview } from '@/modules/font-preview/hooks/useFontPreview';
import Toolbar from '@/modules/font-preview/components/Toolbar/Toolbar';
import TypeTester from '@/modules/font-preview/components/TypeTester/TypeTester';
import FontCard from '@/modules/font-preview/components/FontCard/FontCard';
import styles from './FontPreviewPage.module.css';

const DEFAULT_TEXT = 'The quick brown fox jumps over the lazy dog';

const FontPreviewPage = () => {
  const { fonts, loading } = useFontPreview();
  const [sampleText, setSampleText] = useState(DEFAULT_TEXT);
  const [fontSize, setFontSize] = useState(48);

  const handleTextChange = useCallback((text) => setSampleText(text), []);
  const handleSizeChange = useCallback((size) => setFontSize(size), []);

  return (
    <div className={styles.fontPreviewPage}>
      <Toolbar fontSize={fontSize} onSizeChange={handleSizeChange} />
      <TypeTester value={sampleText} onChange={handleTextChange} />

      <div className={styles.fontPreviewPage__list}>
        {loading && (
          <div className={styles.fontPreviewPage__loading}>
            Loading fonts...
          </div>
        )}

        {!loading && fonts.length === 0 && (
          <div className={styles.fontPreviewPage__loading}>
            No fonts found.
          </div>
        )}

        {fonts.map((fontInfo) => (
          <FontCard
            key={`${fontInfo.filePath}-${fontInfo.styleIndex ?? 0}`}
            fontInfo={fontInfo}
            sampleText={sampleText}
            fontSize={fontSize}
          />
        ))}
      </div>
    </div>
  );
};

export default FontPreviewPage;
