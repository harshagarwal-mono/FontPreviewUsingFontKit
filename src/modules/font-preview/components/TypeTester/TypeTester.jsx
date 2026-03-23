import { useCallback } from 'react';
import styles from './TypeTester.module.css';

const TypeTester = ({ value, onChange }) => {
  const handleInput = useCallback(
    (e) => onChange(e.target.value),
    [onChange],
  );

  return (
    <div className={styles.typeTester}>
      <input
        type="text"
        value={value}
        onChange={handleInput}
        placeholder="Type something to preview..."
        spellCheck={false}
        className={styles.typeTester__input}
      />
    </div>
  );
};

export default TypeTester;
