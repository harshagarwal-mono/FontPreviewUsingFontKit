import { useCallback } from 'react';
import styles from './Toolbar.module.css';

const Toolbar = ({ fontSize, onSizeChange }) => {
  const handleSlider = useCallback(
    (e) => onSizeChange(Number(e.target.value)),
    [onSizeChange],
  );

  return (
    <header className={styles.toolbar}>
      <h1 className={styles.toolbar__title}>Font Preview</h1>
      <div className={styles.toolbar__controls}>
        <label className={styles.toolbar__sizeLabel}>
          <span className={styles.toolbar__sizeValue}>{fontSize}</span>px
          <input
            type="range"
            min="12"
            max="120"
            value={fontSize}
            onChange={handleSlider}
            className={styles.toolbar__slider}
          />
        </label>
      </div>
    </header>
  );
};

export default Toolbar;
