// Builds the deployable site from fv-control.html (an exported page fragment
// without a document skeleton) into a complete index.html.
// Usage: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SRC = 'fv-control.html';
const src = readFileSync(SRC, 'utf8').replace(/^﻿/, '');

// Pull the <title> out of the fragment; it goes into <head>.
const titleMatch = src.match(/<title>([\s\S]*?)<\/title>/i);
const title = titleMatch ? titleMatch[1].trim() : 'FV Control';

// Split the fragment into head material (<style>, <meta>, <link>) and body content.
let rest = src
  .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
  // Platform-specific meta; replaced by viewport-fit=cover below (the CSS uses env(safe-area-inset-*)).
  .replace(/<meta name="claude:[^"]*"[^>]*>\s*/gi, '');

const headParts = [];
rest = rest.replace(/^\s*((?:<style[\s\S]*?<\/style>|<meta[^>]*>|<link[^>]*>)\s*)+/i, (m) => {
  headParts.push(m.trim());
  return '';
});

const description =
  'FV Control brings alarms, cameras, access control and sensors into one calm mobile app. ' +
  'Arm the property, check a camera and unlock a door from anywhere.';

const favicon =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<rect width="64" height="64" rx="14" fill="#0071e3"/>' +
      '<path d="M32 12 16 18v12c0 10.5 6.8 19.4 16 22 9.2-2.6 16-11.5 16-22V18z" fill="#fff"/>' +
      '<path d="m25 32 5 5 9-10" fill="none" stroke="#0071e3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>'
  );

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#fbfbfd" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:title" content="${title} · Smart security">
<meta property="og:description" content="${description}">
<link rel="icon" href="${favicon}">
${headParts.join('\n')}
</head>
<body>
${rest.trim()}
</body>
</html>
`;

writeFileSync('index.html', page);
console.log(`Built index.html from ${SRC} (${(page.length / 1024).toFixed(0)} KB)`);
