# SMK Farabi — Portfolio

A responsive, static portfolio with a dark editorial visual system, acid-green accents, image-led work galleries and compact academic sections. The layout is inspired by the supplied visual reference: a strong typographic title on the left and a gallery wall of selected work on the right.

## Open locally

Open `index.html` in a modern browser. No build step, package manager or backend is required. Keep the folder structure intact so local images, certificates, scripts and styles resolve correctly.

## Main sections

- **Overview:** profile introduction, portrait, contact links and CV download.
- **Profile:** academic profile, university information and long-term academic direction.
- **Achievements:** six real certificate / programme items from `assets/certificates/`, displayed as an image-led gallery. Select a card to open its original PDF or image.
- **Journal:** intentionally empty until real field notes are ready to publish.
- **Selected coursework:** expandable Part I–IV course archive with live search and year filters.
- **Toolkit:** scientific software, programming, research-method and collaboration skills.
- **Projects:** five selected builds displayed as a visual gallery, with a detail panel and available live/source links.
- **Research:** intentionally empty until documented research work or verified outputs are ready.
- **Academic community and contact:** current student activities and contact links.

## Update the portfolio

### Add or update a project

1. Put the image/cover for the project inside `assets/work-covers/` (SVG, PNG, JPG or WebP works).
2. Open `js/projects.js` and edit or add an object in the `projects` array.
3. Set `cover` to the local path, for example `assets/work-covers/my-project.webp`.
4. Add the project name, honest description, technology tags, category and any real live/source links.

The same project data powers the homepage gallery and `projects.html`. The homepage shows all projects as a card wall; selecting one updates the detail panel. In the project archive, cards include the cover, description, tags and links.

The current SVG covers are designed title artworks, not screenshots of the actual applications. Replace a cover with a real project screenshot whenever you have a suitable image.

### Add an achievement or certificate

1. Place the original PDF or image and its preview image in `assets/certificates/`.
2. In `index.html`, duplicate one `.certificate-thumb` button inside `.achievement-gallery`.
3. Update its `data-certificate-title`, `data-certificate-issuer`, `data-certificate-date`, `data-certificate-type`, `data-certificate-src` and `data-certificate-preview` values.
4. Replace the visible thumbnail image, accessible `alt` text, small category label and card title.

Use `data-certificate-type="pdf"` for PDFs and `data-certificate-type="image"` for image credentials. Selecting a card updates the details panel; selecting that panel opens the original credential.

### Add a journal entry later

Keep `js/posts.js` as `const posts = [];` while there are no finished entries. When you are ready, use `codegenerator.html` or follow `BLOG-GUIDE.md`, then add the real post object to the array. The Journal sections will automatically render the entry; until then they show an empty state.

### Add research later

The Research and Publications pages are intentionally empty for now. Only add a documented project, poster, paper, preprint or academic contribution once you have real material and accurate details. Add verified outputs to `js/publications.js`.

### Update the CV and portrait

- Replace `assets/SMK-Farabi-CV.pdf` with an updated file using the same filename.
- `assets/images/pic1.jpg` is the homepage portrait.
- `assets/images/pic2.jpg` is retained as an additional portrait for future use.

## Included interactions

- Responsive mobile navigation and active-section indication.
- Scroll progress and reduced-motion-aware reveal animations.
- Interactive project and achievement galleries.
- Searchable, filterable coursework and project archive.
- Certificate PDF/image preview dialog.
- Copy-email control and mailto contact form (no backend and no message storage).
- Downloadable CV PDF.

## Deployment

This is a static website. It can be deployed to GitHub Pages, Cloudflare Pages, Netlify or another static host. Upload the full folder with the original paths unchanged.
