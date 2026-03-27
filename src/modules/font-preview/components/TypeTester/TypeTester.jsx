import { useCallback } from 'react';
import styles from './TypeTester.module.css';

const TypeTester = ({ value, onChange, onFocus }) => {
  const handleInput = useCallback(
    (e) => onChange(e.target.value),
    [onChange],
  );

  const handleFocus = useCallback(
    (e) => {
      onFocus?.(e);
    },
    [onFocus],
  );

  return (
    <div className={styles.typeTester}>
      <input
        type="text"
        value={value}
        onChange={handleInput}
        onFocus={handleFocus}
        placeholder="Type something to preview..."
        spellCheck={false}
        className={styles.typeTester__input}
      />
    </div>
  );
};

export default TypeTester;
