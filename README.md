# NaturoFiber V3 design review

This repository is a preview. It leaves the production domain and the existing V2 deployment separate. No build or third-party service is needed. Serve this folder with a static web server or open index.html locally. For example, run `python -m http.server 3000` and visit http://localhost:3000/.

## Review routes

- index.html — default product-led home. Use the two arrows or swipe on the image to change studies.
- concepts.html — index of the three homepage options for internal review.
- layers.html — materials-led introduction with a working laminate model.
- field.html — editorial introduction featuring the laboratory.
- technology.html, products.html, facilities.html, about.html and contact.html are shared by all three.

Home links return to the default product-led page. Each product has a deep link, for example products.html#plates. Contact accepts the selected product, topic or industry in the URL. No enquiry data is posted to a server. Visitors send their own email using the draft or copy feature.

## Before publication

1. Review the reconstructed vector logo and favicon against the original approved artwork. Replace with exports from the original master where available.
2. Five product images are generated concept illustrations. The original preview provided the lab, grid and founder images. Confirm reuse rights, captions and scientific wording before release. Product readiness, qualification, availability and environmental performance require founder confirmation.
3. Choose one homepage. Exclude the two alternate homepages and concepts.html from the production build. Restore production-specific metadata, absolute social image URLs, sitemap, indexing and canonical links after approval. The page-level noindex and robots.txt here are intentional.
4. If direct delivery is enabled later, verify consent, routing and inbox delivery before changing the button wording. Current contact handling uses mailto and the browser clipboard.
5. Keep the font licenses in assets/fonts with the files. Layout and interactions live in css/site.css and js/main.js. Header and footer markup is repeated in the static HTML pages.
