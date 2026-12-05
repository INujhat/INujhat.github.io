import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';

function Portfolio() {
  useEffect(() => {
    const fallback = document.getElementById('static-portfolio');
    if (fallback) fallback.remove();
    document.getElementById('root').hidden = false;
    const scrollToSection = () => {
      const id = window.location.hash.slice(1);
      if (id) document.getElementById(id)?.scrollIntoView({ block: 'start' });
    };
    scrollToSection();
    window.addEventListener('hashchange', scrollToSection);
    return () => window.removeEventListener('hashchange', scrollToSection);
  }, []);
  return <App />;
}

createRoot(document.getElementById('root')).render(<Portfolio />);
