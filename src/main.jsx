import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { FontPreviewPage } from '@/modules/font-preview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FontPreviewPage />
  </StrictMode>,
);
