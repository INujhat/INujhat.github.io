import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';

function Portfolio() {
  useEffect(() => {
    const fallback = document.getElementById('static-portfolio');
    if (fallback) fallback.hidden = true;
    document.getElementById('root').hidden = false;
  }, []);
  return <App />;
}

createRoot(document.getElementById('root')).render(<Portfolio />);
