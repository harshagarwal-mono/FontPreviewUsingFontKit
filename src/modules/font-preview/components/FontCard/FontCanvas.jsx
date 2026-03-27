import { useRef, useEffect } from 'react';
import { renderGlyphsToCanvas } from '@/modules/font-preview/utils/canvasRenderer';
import styles from './FontCard.module.css';

const EMPTY_W = 200;
const EMPTY_H = 40;

function clearCanvasToEmpty(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = EMPTY_W;
  canvas.height = EMPTY_H;
  canvas.style.width = `${EMPTY_W}px`;
  canvas.style.height = `${EMPTY_H}px`;
  ctx.clearRect(0, 0, EMPTY_W, EMPTY_H);
}

/**
 * Renders glyph preview data to a canvas. Keeps canvas logic out of FontCard.
 */
const FontCanvas = ({ preview, fontSize }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!preview) {
      clearCanvasToEmpty(canvas);
      return;
    }

    renderGlyphsToCanvas(canvas, preview, fontSize);
  }, [preview, fontSize]);

  return <canvas ref={canvasRef} className={styles.fontCard__canvas} />;
};

export default FontCanvas;
