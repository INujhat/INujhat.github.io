import React, { useEffect } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';

function Portfolio() {
  useEffect(() => {
    const root = document.getElementById('root');
    const fallback = document.getElementById('static-portfolio');
    if (fallback) {
      fallback.remove();
      root.hidden = false;
    }
    // A browser may finish loading an image before React attaches handlers.
    for (const img of root.querySelectorAll('figure img')) {
      if (img.complete && !img.naturalWidth) img.closest('figure').hidden = true;
    }
    const id = window.location.hash.slice(1);
    if (fallback && id) document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }, []);
  return <App />;
}

const root = document.getElementById('root');
if (root.hasAttribute('data-prerendered')) {
  hydrateRoot(root, <Portfolio />);
} else {
  createRoot(root).render(<Portfolio />);
}
