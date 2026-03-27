import { useState, useCallback } from 'react';
import Toolbar from '@/modules/font-preview/components/Toolbar/Toolbar';
import TypeTester from '@/modules/font-preview/components/TypeTester/TypeTester';
import FontCard from '@/modules/font-preview/components/FontCard/FontCard';
import styles from './FontPreviewPage.module.css';

const DEFAULT_TEXT = 'The quick brown fox jumps over the lazy dog';

/** Absolute path to the project root (folder that contains `sample-fonts`). Adjust for your machine or CI. */
const PROJECT_ROOT =
  '/Users/devanshnigam/Desktop/MTFRepos/FontPreviewUsingFontKit';

const FONTS = [
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/AppleSDGothicNeo-Korean.ttc`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/GeezaPro-Arabic.ttc`,
    styleIndex: 2,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/IrianisadfstdItalic.ttc`,
    styleIndex: 1,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/Kohinoor-Devanagari.ttc`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/Monaco.ttf`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/NewPeninimMT-Hebrew.ttc`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/Roboto-Regular.woff`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/Roboto-Regular.woff2`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/STHeitiLight-Chinese.ttc`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/STIXGeneral.otf`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/STIXIntUpSmReg-Math.otf`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/Thonburi.ttc`,
    styleIndex: 0,
  },
  {
    fontPath: `${PROJECT_ROOT}/sample-fonts/ZapfDingbats.ttf`,
    styleIndex: 0,
  },
];

const FontPreviewPage = () => {
  const [sampleText, setSampleText] = useState(DEFAULT_TEXT);
  const [fontSize, setFontSize] = useState(48);
  const [isDefault, setIsDefault] = useState(true);

  const handleTextChange = useCallback((text) => setSampleText(text), []);
  const handleSizeChange = useCallback((size) => setFontSize(size), []);

  const handleTypeTesterFocus = useCallback(() => {
    if (isDefault) {
      setIsDefault(false);
      setSampleText('');
    }
  }, [isDefault]);

  return (
    <div className={styles.fontPreviewPage}>
      <Toolbar fontSize={fontSize} onSizeChange={handleSizeChange} />
      <TypeTester
        value={sampleText}
        onChange={handleTextChange}
        onFocus={handleTypeTesterFocus}
      />

      <div className={styles.fontPreviewPage__list}>
        {FONTS.map((font) => (
          <FontCard
            key={`${font.fontPath}-${font.styleIndex}`}
            fontPath={font.fontPath}
            styleIndex={font.styleIndex}
            sampleText={sampleText}
            fontSize={fontSize}
            isDefault={isDefault}
          />
        ))}
      </div>
    </div>
  );
};

export default FontPreviewPage;
