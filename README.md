# FIRST Futures — modular website

This is a standalone website prototype. It has not changed or published your existing Google Site.

## Preview and publish
Extract the complete folder and open `index.html` in your browser. Keep the HTML pages, CSS, JavaScript and `assets` folder together. The guides are local pages; for everyone to access the site, publish the complete folder to a static web host. YouTube videos require an internet connection.

## Edit the site
- `index.html`: home page, including the videos and original-site link.
- `discovery.html`, `planning.html`, `action.html`: full, editable guides. Each topic is a separate `article` block; add or rearrange blocks to reorganize a page. Update the “In this guide” anchors if you change topic IDs.
- `content.js`: add, reorder or edit home-page resource cards. Link to a local HTML page in `url`.
- `styles.css`: common design tokens and styles. Primary orange `#ff6400` and blue `#04315d` are at the top.
- `site.js`: renders the cards and handles optional scroll reveals.
- `motion.js`: controls the reading-progress indicator, back-to-top button, and optional pointer-based card motion. Animations respect reduced-motion settings.
- `assets/first-futures-logo.png`: the supplied logo, cropped to remove excess white space. `assets/first-futures-logo-transparent.png`: transparent-background version used in the footer.
- `assets/workshop.png`: illustrative AI-generated image; replace with a licensed team photo and update its alt text.

The guide text was adapted from the existing FIRST Futures site. Videos link to FIRST Futures YouTube videos that match the original site’s topics. The only Google Sites link is the footer’s “Original site” link. Google Sites cannot directly import the full custom code as a native editable site; you can host it separately or recreate the design there.
