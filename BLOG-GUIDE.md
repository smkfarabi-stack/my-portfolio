# Adding a journal entry

The Journal reads published entries from `js/posts.js` and displays them on both the homepage and `blog.html`.

1. Open `codegenerator.html` in the portfolio folder.
2. Choose **Blog post** and complete the title, excerpt, full note, date, category and optional cover.
3. Generate the entry. Copy the object into the `posts` array in `js/posts.js`, or download the generated snippet as a `.js` file first.
4. Keep only finished writing in the live journal.

## Media locations

- Local images: `assets/images/journal/` — use a path such as `assets/images/journal/lab-notes.jpg`.
- Local videos: `assets/videos/journal/` — use a path such as `assets/videos/journal/experiment.mp4`.
- External covers must be a direct image/video file URL, not a social-media post-page URL.

Set `mediaType` to `image`, `video` or `none`. Add a short `mediaAlt` description for images. Set `featured: true` on the one entry you want to highlight on the homepage. Add `link` only when the full article is hosted elsewhere.
