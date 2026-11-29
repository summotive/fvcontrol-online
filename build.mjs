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

// Favicon: the simplified logo mark from brand/favicon.svg, inlined so it needs no extra request.
const favicon = 'data:image/svg+xml,' + encodeURIComponent(readFileSync('brand/favicon.svg', 'utf8').trim());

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
<link rel="icon" type="image/svg+xml" href="${favicon}">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
${headParts.join('\n')}
</head>
<body>
${rest.trim()}
</body>
</html>
`;

writeFileSync('index.html', page);
console.log(`Built index.html from ${SRC} (${(page.length / 1024).toFixed(0)} KB)`);
