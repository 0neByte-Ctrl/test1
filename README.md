# FIRST Futures — modular website

FIRST Futures is a social media initiative and career resource hub for students transitioning beyond FIRST Illinois robotics. This standalone site is published separately from the original Google Site.

## Preview and publish
Extract the complete folder and open `index.html` in your browser. Keep the HTML pages, CSS, JavaScript and `assets` folder together. The guides are local pages; for everyone to access the site, publish the complete folder to a static web host. YouTube videos require an internet connection.

## Edit the site
- `index.html`: home page, including the initiative’s mission, partner information, videos, and original-site link.
- The social footer is included in each HTML page. Update a social link in all four pages when it changes.
- `assets/favicon.svg`, `assets/favicon.png`, and `favicon.ico`: transparent career-path favicon files.
- `discovery.html`, `planning.html`, `action.html`: full, editable guides. Each topic is a separate `article` block; add or rearrange blocks to reorganize a page. Update the “In this guide” anchors if you change topic IDs.
- `content.js`: add, reorder or edit home-page resource cards. Link to a local HTML page in `url`.
- `styles.css`: common design tokens and styles. Primary orange `#ff6400` and blue `#04315d` are at the top.
- `site.js`: renders the editable home-page cards.
- `video.js` and `assets/video-thumbnails/`: locally hosted video previews that open an embedded YouTube player on click. Update each video link, ID, title, and thumbnail together when changing a video. A direct YouTube link remains available below each player.
- `motion.js`: controls the reading-progress indicator, back-to-top button, repeated scroll-entry effects, and optional pointer-based card motion. Animations respect reduced-motion settings.
- `assets/first-futures-logo.png`: the supplied logo, cropped to remove excess white space. `assets/first-futures-logo-transparent.png`: transparent-background version used in the footer.
- `assets/workshop.png`: illustrative AI-generated image; replace with a licensed team photo and update its alt text.

The guide text was adapted from the existing FIRST Futures site. Videos link to FIRST Futures YouTube videos that match the original site’s topics. The only Google Sites link is the footer’s “Original site” link. Google Sites cannot directly import the full custom code as a native editable site; you can host it separately or recreate the design there.

## Homepage slideshow
The homepage carousel fades between three illustrative, AI-generated photos every 3 seconds. Use the arrows or Pause button to control it; reduced-motion preferences stop automatic playback by default. To change or add photos, edit the image elements inside `.carousel-images` in `index.html`, update their alt text, and put the new image files in `assets/`. The controls and counter adapt automatically. See `carousel.js` to adjust timing or fade behavior (fade duration is in `styles.css`). Replace the illustrations with licensed real team photos before publication if desired.

## GitHub Pages: images and publishing
1. Extract this ZIP. Upload the contents—including the complete `assets/` folder—not the ZIP itself. Put `index.html`, the other HTML files, the CSS and JS files, and `assets/` together in the GitHub Pages publishing folder (usually the repository root or `/docs`).
2. In your repository, check **Settings → Pages** to see the branch and folder actually being published. Commit the files to that location, then wait for the Pages deployment to finish.
3. These exact files must exist, with the same lowercase spelling: `assets/workshop.png`, `assets/workshop-design.png`, and `assets/workshop-team.png`. File names and folder names are case-sensitive on GitHub Pages. Header/footer logos and the favicon are in the same `assets/` folder.
4. If you replace a photo, either keep its exact file name or update the matching `src` in `index.html` (and the alt text). A photo named `Workshop.png` is different from `workshop.png`; a `.jpg` is different from a `.png`.
5. After the deployment completes, refresh the page. To check a file directly, open `assets/workshop.png` relative to the site URL—for example, if your site is `https://YOUR-NAME.github.io/YOUR-REPO/`, check `https://YOUR-NAME.github.io/YOUR-REPO/assets/workshop.png`. A 404 usually means the file or path is not present in the deployed folder. Do not use local file paths like `C:\...` in HTML.
6. If it still fails, share your GitHub repository URL and published site URL so the actual deployed paths can be inspected.

The footer’s “Original site” link is the only link back to the Google Site. The site itself does not need a framework, install step, or build.
