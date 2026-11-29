# fvcontrol-online

Static website for FV Control.

- `fv-control.html` – source page (exported fragment, no `<head>`).
- `index.html` – the published site, generated from the source. Do not edit by hand.
- `build.mjs` – wraps the source in a full HTML document (doctype, `lang`, charset, viewport, description, Open Graph tags, favicon).

## Build

```sh
node build.mjs
```

Run it again whenever `fv-control.html` changes, then commit both files.

## Hosting

The site is plain static HTML with no external dependencies (fonts are embedded), so any static host works.
For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root. `.nojekyll` is included so the files are served as is.
