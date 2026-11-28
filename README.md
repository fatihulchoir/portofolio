# Portfolio — Muhammad Fatihul Choir

Static site (HTML + CSS + JS), no build needed to run or deploy.

```
index.html        all page content
css/style.css     compiled Tailwind CSS + custom styles (what the page loads)
js/main.js        speech bubble, hero waves, credentials dock, scroll reveals, Lenis smooth scroll
vendor/           Lenis 1.3.27 (smooth scroll)
assets/           avatar.png, CV PDF, cursor
src/              sources for css/style.css (only needed if you add new Tailwind classes)
```

## Run in VS Code

Open this folder, right-click `index.html` → **Open with Live Server** (or **Open with Five Server**).

## Deploy

**Vercel:** push the folder to a GitHub repo → vercel.com → Add New → Project → import the repo → Framework Preset "Other" → Deploy.

**GitHub Pages:** push to a repo → Settings → Pages → Deploy from branch → `main` / root.

## Editing

- Text: edit `index.html` directly.
- Credentials: edit the `credentialsData` list in `js/main.js`. To add a certificate image later, put it in `assets/` and it can be shown in the preview box.
- Speech-bubble lines: `speechQuotes` in `js/main.js`.

### If you add Tailwind classes that did not exist before

`css/style.css` only contains the classes already used. After adding new ones, rebuild it:

```sh
npx @tailwindcss/cli -i src/input.css -o css/style.css --minify
```
