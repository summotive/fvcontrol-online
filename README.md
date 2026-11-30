# fvcontrol-online

Static website for FV Control, live at https://fvcontrol.com/ (the old fvcontrol.online redirects there).

- `fv-control.html` – source page (exported fragment, no `<head>`).
- `index.html` – the published page, generated from the source. Do not edit by hand.
- `build.mjs` – wraps the source in a full HTML document (doctype, `lang`, charset, viewport, description, Open Graph tags, favicon).
- `brand/` – logo: `fv-control-icon.svg` (source), `favicon.svg`, 8K PNGs (`fv-control-icon-8k.png` 7680×7680,
  `fv-control-logo-8k.png` and `fv-control-logo-white-8k.png` 7680×2048, transparent). Also served at
  https://fvcontrol.com/brand/.
- `apple-touch-icon.png` – 180×180 home-screen icon.
- `.htaccess` – server config for the hosting: HTTPS and bare-domain redirect, no directory listing, security headers.

## Build

```sh
node build.mjs
```

Run it whenever `fv-control.html` changes, then commit both files.

## Deploy

Every push to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml): it builds the page and uploads
`index.html` and `.htaccess` over FTPS to the Namecheap hosting (`public_html/`). It can also be started by hand
from the Actions tab (Run workflow).

Repository secrets it needs (Settings → Secrets and variables → Actions):

| Secret         | Value                                            |
| -------------- | ------------------------------------------------ |
| `FTP_SERVER`   | FTP host from cPanel, e.g. `ftp.fvcontrol.online` |
| `FTP_USERNAME` | cPanel FTP account                               |
| `FTP_PASSWORD` | password of that FTP account                     |

If the FTP account's home directory is already `public_html`, add the repository variable `FTP_SERVER_DIR` = `./`.
