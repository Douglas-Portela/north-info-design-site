# North Info Design

North Info Design website: web design and IT support in Northern Canada.
Static site (plain HTML, CSS and JavaScript), in **English**.

## Structure

```
index.html          single-page app; pages switch by URL hash (#home, #design, #quote-design...)
css/styles.css      all styling (colours, menu, silhouettes, scenery)
js/app.js           English copy, menus, forms and chat
assets/             images (aurora, animal silhouettes) and favicon
CNAME               site domain for GitHub Pages
```

## Open and edit in VS Code

1. Open the project folder in VS Code (File > Open Folder).
2. Install the **Live Server** extension (VS Code suggests it on open).
3. Right-click `index.html` > **Open with Live Server**. The site opens in the browser and refreshes on save.

## What to edit

| What to change | Where |
|---|---|
| Site email (forms and footer) | `js/app.js`, line `var EM="..."` (and the top bar in `index.html`) |
| Copy and services | `js/app.js`, the `C` object |
| Colours | `css/styles.css`, variables at the top (`--brand`, `--grn`, `--vio`...) |
| Hours and phone | `js/app.js`, the `cont` section |
| Photo on the About page | `assets/Eu.webp`, shown by `about()` in `js/app.js` |

## Publish on GitHub

```bash
git init
git add .
git commit -m "First version of the site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/north-info-design.git
git push -u origin main
```

## Put the site online with GitHub Pages (free)

1. In the repository: **Settings > Pages**.
2. Under **Source**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
3. In a few minutes the site will be available at `https://YOUR-USERNAME.github.io/north-info-design/`.

### Use the northinfodesign.com domain (GoDaddy)

1. In **Settings > Pages > Custom domain**, type `northinfodesign.com` and save (the `CNAME` file is already in the project).
2. At GoDaddy, open the domain **DNS** and create:
   - 4 **A** records named `@`, pointing to the GitHub Pages IPs: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   - 1 **CNAME** record named `www`, pointing to `YOUR-USERNAME.github.io`.
3. Back in Settings > Pages, check **Enforce HTTPS** when the option becomes available (it can take a few hours).

Check the current values in the GitHub Pages documentation ("Managing a custom domain for your GitHub Pages site"), as they can change. Do not delete GoDaddy's email (MX) records, so contact@northinfodesign.com keeps working.

## Known pending items

- **Quote forms:** on submit, they open the visitor's email program with the request ready (`mailto:`). To receive requests directly in your inbox, connect a form service (for example Formspree or Web3Forms).
- **Chat:** a button-guided assistant. For live chat, install the Crisp (or Tawk.to) code before `</body>` in `index.html`.
- **Phone number**, if you want to include one.
