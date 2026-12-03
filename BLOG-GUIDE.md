# Adding a journal entry

The Journal reads published entries from `js/posts.js` and displays them on both the homepage and the Journal archive. Only add finished writing; do not leave sample or draft entries in the live portfolio.

1. Open `codegenerator.html` in the portfolio folder.
2. Choose **Blog post**, then add the final title, excerpt, full note, date, category and optional image/video path.
3. Generate and copy the entry object.
4. Paste the object into the `posts` array in `js/posts.js`.

For a local image or video, put the file in `assets/blog/` and use a path such as `assets/blog/lab-notes.jpg` or `assets/blog/experiment.mp4`. For an online cover, use the **direct media-file URL** (for example, a URL ending in `.jpg`, `.png`, `.webp`, `.gif` or `.mp4`). A Reddit/Instagram/Facebook post-page URL is not an image file and will not render inside an `<img>` element.

- Use `mediaType: "image"` for an image cover.
- Use `mediaType: "video"` for a direct video file such as MP4.
- Use `mediaType: "none"` when no media is needed.
- Set `featured: true` for the one entry you want featured on the homepage.
- Add `link` only when the full article lives on another page or platform.

After adding a real post, the home Journal panel and `blog.html` archive will populate automatically. Until then, both pages show an empty state.
