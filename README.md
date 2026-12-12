# Portfolio

My project portfolio, built with React, TypeScript, three.js and Vite.

Needs Node.js 20.19 or newer.

```bash
npm ci
npm run dev      # http://localhost:5173
npm run lint
npm test
npm run build    # type check, then static site in dist/
```

Every page has a dark and a light theme. The 3D picture shows real results: fares of eight airlines before departure from
the [Flight Price Predictor](https://github.com/jasmeet-singh-dev/Flight_Price_Predictor), and weekly Bitcoin forecasts
from the [Crypto Tracker](https://github.com/jasmeet-singh-dev/Crypto_Tracker). With both projects cloned next to this
folder, `node scripts/hero.mjs` updates its numbers.

## Changing the content

- `src/data/profile.ts`: name, introduction and links. A link without a value is not shown. `cv` is a file in `public/`.
- `src/data/projects.ts`: the projects, in the order of the page. Cover images are in `public/projects/<name>/`.
  - `next` is shown as planned work. Move an item to `features` only when it exists in the repository.
  - A project with a live website in `demo` also needs a cover and a `website` text that says what happens there; the
    tests check this. Set `demo` only while the website works.

## Publishing

On every push to `main`, GitHub Actions checks everything and publishes the website to GitHub Pages. This needs
**Settings > Pages > Source** set to **GitHub Actions** once. The site uses relative paths and keeps the page in the URL
hash, so `dist/` works on any static host.
