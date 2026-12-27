# NaturoFiber website, V3

Six static pages: Home, Technology, Products, Facilities, About and Contact. No build step. To preview, run `python -m http.server 3000` in this folder and open http://localhost:3000/.

`archive/` holds the two alternative homepages and the design chooser. `.vercelignore` keeps that folder out of a Vercel deployment.

## Before replacing www.naturofiber.com

1. Founders approve this exact version, including the photographs, captions and technical wording.
2. Paste the Web3Forms key into `WEB3FORMS_KEY` in `js/main.js` and send one test enquiry. Until then the form opens the visitor's email app.
3. Confirm which Vercel project, repository and branch serve the company domain.

## Notes

- `assets/logo.svg` is built from the shapes in the approved logo PDF. `assets/favicon.svg` is a square crop of the same artwork.
- Five product images are generated concept renders. Keep their labels, and replace them when real photographs exist.
- The figures under "Why natural fibre?" link to their published sources. Do not add figures without one.
- Pages are indexable on the company domain. `js/main.js` adds a noindex tag on github.io previews.
- Header and footer markup is repeated in every page.
- Keep the font licences in `assets/fonts`.
