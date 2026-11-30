// Builds the deployable site from fv-control.html (an exported page fragment
// without a document skeleton) into a complete index.html.
// Usage: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';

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

// Fonts: the source embeds them as base64 data URIs, which bloats the HTML and is re-downloaded on every
// visit. Write each one to fonts/<name>-<hash>.woff2 (cached for a year, the hash changes with the content)
// and preload the Latin subset, which every page needs.
rmSync('fonts', { recursive: true, force: true });
mkdirSync('fonts');
const fontFiles = [];
for (let i = 0; i < headParts.length; i++) {
  headParts[i] = headParts[i].replace(/url\(data:font\/woff2;base64,([A-Za-z0-9+/=]+)\)/g, (_, b64) => {
    const buf = Buffer.from(b64, 'base64');
    const name = `fonts/inter-${fontFiles.length ? 'ext' : 'latin'}-${createHash('sha256').update(buf).digest('hex').slice(0, 10)}.woff2`;
    writeFileSync(name, buf);
    fontFiles.push(name);
    return `url(${name})`;
  });
}
const preload = fontFiles.length ? `<link rel="preload" href="${fontFiles[0]}" as="font" type="font/woff2" crossorigin>` : '';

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
<meta property="og:url" content="https://fvcontrol.com/">
<link rel="canonical" href="https://fvcontrol.com/">
<meta property="og:title" content="${title} · Smart security">
<meta property="og:description" content="${description}">
${preload}
<link rel="icon" type="image/svg+xml" href="brand/favicon.svg">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
${headParts.join('\n')}
</head>
<body>
${rest.trim()}
</body>
</html>
`;

writeFileSync('index.html', page);
console.log(`Built index.html from ${SRC} (${(page.length / 1024).toFixed(0)} KB) and ${fontFiles.length} font files`);
