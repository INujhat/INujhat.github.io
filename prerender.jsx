import React from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import App from './App.jsx';

// Generate the same markup React hydrates, rather than displaying a second
// layout while the JavaScript bundle loads. Keep styles in the first response.
let html = await readFile('dist/index.html', 'utf8');
const start = html.indexOf('<div id="static-portfolio">');
const endMarker = '<div id="root" hidden></div>';
const end = html.indexOf(endMarker, start);
if (start < 0 || end < 0) throw new Error('Portfolio template markers missing');
const markup = renderToString(<App />);
html = html.slice(0, start) + '<div id="root" data-prerendered="true">' +
  markup + '</div>' + html.slice(end + endMarker.length);

let inlined = false;
for (const match of html.matchAll(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/gi)) {
  const href = match[0].match(/\bhref=["']([^"']+)["']/i)?.[1];
  if (!href || !/^(?:\.\/)?assets\/[\w.-]+\.css$/.test(href)) continue;
  const css = await readFile(resolve('dist', href), 'utf8');
  html = html.replace(match[0], '<style>' + css + '</style>');
  inlined = true;
}
if (inlined) {
  html = html.replace(/<style id="first-paint-css">[\s\S]*?<\/style>/, '');
} else if (!html.includes('id="first-paint-css"')) {
  const css = await readFile('style.css', 'utf8');
  html = html.replace('</head>', '<style>' + css + '</style></head>');
}
await writeFile('dist/index.html', html);
console.log('Prerendered portfolio, inlined CSS and retained React hydration.');
