# SMK Farabi — Portfolio

A responsive, static portfolio for chemistry, research, learning notes and digital projects. It runs directly in a modern browser: no build step, package manager, backend or database is required.

## Open locally

Open `index.html` in a modern browser. Keep the folder structure intact so images, documents, scripts and styles resolve correctly.

## Main pages

- `index.html` — profile, academic background, achievements, journal spotlight, projects and contact.
- `blog.html` — journal archive with expandable long-form field notes.
- `projects.html` — searchable and filterable project archive.
- `publications.html` — verified academic output archive. It stays empty until documented work is added.
- `research.html` — research interests, separate from completed outputs.
- `codegenerator.html` — generates valid project, publication and journal data objects; snippets can be copied or downloaded.

## Asset library

All media is grouped by purpose and type under `assets/`:

```text
assets/
├── audio/                         # Audio assets
├── documents/
│   ├── certificates/              # Original certificate PDFs
│   └── cv/                        # Curriculum vitae
├── fonts/                         # Optional local font files
├── icons/                         # Site icons and favicon
├── images/
│   ├── backgrounds/               # Background artwork
│   ├── certificates/              # Certificate preview images
│   ├── journal/                   # Journal cover images
│   ├── profile/                   # Profile / portrait imagery
│   └── project-covers/            # Project cover artwork
└── videos/
    └── journal/                   # Journal video covers
```

## Add or update content

### Journal

Use `codegenerator.html` → **Blog post**, generate an object and paste it into the `posts` array in `js/posts.js`. Put local image covers in `assets/images/journal/` and videos in `assets/videos/journal/`. Set `featured: true` on the entry to highlight on the homepage. See `BLOG-GUIDE.md` for details.

### Projects

Put cover artwork in `assets/images/project-covers/`. Generate a Project object or edit `js/projects.js` directly. The generated object includes the `name`, `cover`, `description`, `link`, `code`, `tech`, `icon`, `category`, `kind` and `featured` fields used by the project archive.

### Publications

Only add verified papers, posters, preprints, conference contributions or theses to `js/publications.js`. A DOI/source link is useful but optional. Research interests should remain on `research.html`, not be listed as completed outputs.

### Certificates, CV and profile images

- Original certificate PDFs: `assets/documents/certificates/`
- Certificate preview images: `assets/images/certificates/`
- CV: `assets/documents/cv/SMK-Farabi-CV.pdf`
- Profile images: `assets/images/profile/`

When replacing a file, keep its filename or update every reference to it in the HTML/data files.

## Deployment

This is a static website and can be deployed to GitHub Pages, Cloudflare Pages, Netlify or another static host. Upload the complete `my-portfolio-main` folder and preserve the directory structure.
