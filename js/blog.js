(() => {
  const archive = document.querySelector('#blog-archive');
  if (!archive || typeof posts === 'undefined') return;

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const displayDate = value => {
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  };
  const postHref = post => post.link || `#${encodeURIComponent(post.id || '')}`;
  const media = post => {
    if (!post.mediaUrl || post.mediaType === 'none') return '<div class="archive-media archive-media-art"><span>FIELD<br>NOTES</span></div>';
    if (post.mediaType === 'video') return `<div class="archive-media archive-media-video"><video controls preload="metadata" src="${escapeHTML(post.mediaUrl)}"></video><span class="media-play"><i class="bx bx-play"></i></span></div>`;
    const source = post.mediaSource || post.link || '';
    const fallbackLink = source ? `<a href="${escapeHTML(source)}" target="_blank" rel="noopener noreferrer">Open original source <i class="bx bx-up-right-arrow-alt"></i></a>` : '<span>Please check the media URL in js/posts.js.</span>';
    return `<div class="archive-media"><img src="${escapeHTML(post.mediaUrl)}" alt="${escapeHTML(post.mediaAlt || post.title || 'Journal image')}" loading="lazy" referrerpolicy="no-referrer"><div class="archive-media-error" hidden><strong>Image could not be loaded.</strong>${fallbackLink}</div></div>`;
  };
  const formatParagraph = value => escapeHTML(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const reader = post => {
    if (post.content) {
      const paragraphs = String(post.content).split(/\n\s*\n/).filter(Boolean).map(paragraph => `<p>${formatParagraph(paragraph).replace(/\n/g, '<br>')}</p>`).join('');
      return `<details class="post-reader"><summary>Read field note <i class="bx bx-plus"></i></summary><div>${paragraphs}</div></details>`;
    }
    if (post.link) return `<a class="archive-read-link" href="${escapeHTML(postHref(post))}" target="_blank" rel="noopener noreferrer">Read article <i class="bx bx-arrow-up-right"></i></a>`;
    return '<span class="archive-read-link archive-read-muted">Short note</span>';
  };
  const ordered = [...posts].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  archive.innerHTML = ordered.length ? ordered.map(post => `<article class="archive-post" id="${escapeHTML(post.id)}">${media(post)}<div class="archive-post-copy"><div class="featured-note-meta"><span>${escapeHTML(post.category || 'Field note')}</span><i></i><span>${escapeHTML(displayDate(post.date))}</span></div><h2>${escapeHTML(post.title)}</h2><p>${escapeHTML(post.excerpt)}</p><div class="archive-post-bottom"><span>${escapeHTML(post.readTime || 'Read')}</span>${post.content ? '' : reader(post)}</div>${post.content ? reader(post) : ''}</div></article>`).join('') : `<div class="empty-work-panel blog-empty-panel"><span class="empty-orbit"><i class="bx bx-notepad"></i></span><span class="empty-kicker">FIELD NOTES / 000</span><h3>No entries published yet.</h3><p>This journal will collect reflections and study notes when they are ready to share. No draft or sample article is being presented as published work.</p><a class="text-link" href="codegenerator.html">Journal workspace <i class="bx bx-up-right-alt"></i></a></div>`;

  archive.querySelectorAll('.archive-media img').forEach(image => {
    image.addEventListener('error', () => {
      image.hidden = true;
      const fallback = image.parentElement?.querySelector('.archive-media-error');
      if (fallback) fallback.hidden = false;
    }, { once: true });
  });
})();
