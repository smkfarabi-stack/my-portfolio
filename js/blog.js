(() => {
  'use strict';
  const archive = document.querySelector('#blog-archive');
  if (!archive || typeof posts === 'undefined') return;

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const displayDate = value => {
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? escapeHTML(value) : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  };
  const safeHref = value => escapeHTML(value);
  const formatInline = value => escapeHTML(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const formatContent = value => {
    const lines = String(value ?? '').replace(/\r/g, '').split('\n');
    const blocks = [];
    let paragraph = [];
    let list = [];
    const flushParagraph = () => {
      if (paragraph.length) {
        blocks.push(`<p>${paragraph.map(formatInline).join('<br>')}</p>`);
        paragraph = [];
      }
    };
    const flushList = () => {
      if (list.length) {
        blocks.push(`<ul>${list.map(item => `<li>${formatInline(item)}</li>`).join('')}</ul>`);
        list = [];
      }
    };
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) { flushParagraph(); flushList(); continue; }
      if (/^[-*]\s+/.test(trimmed)) {
        flushParagraph();
        list.push(trimmed.replace(/^[-*]\s+/, ''));
      } else {
        flushList();
        paragraph.push(trimmed);
      }
    }
    flushParagraph(); flushList();
    return blocks.join('');
  };
  const media = post => {
    const url = String(post.mediaUrl || '').trim();
    if (!url || post.mediaType === 'none') return '<div class="archive-media archive-media-art" aria-hidden="true"><span>FIELD<br>NOTES</span><i class="bx bx-atom"></i></div>';
    if (post.mediaType === 'video') {
      return `<div class="archive-media archive-media-video"><video controls preload="metadata" playsinline src="${safeHref(url)}"></video><span class="media-play" aria-hidden="true"><i class="bx bx-play"></i></span></div>`;
    }
    const source = post.mediaSource || post.link || '';
    const fallback = source
      ? `<a href="${safeHref(source)}" target="_blank" rel="noopener noreferrer">Open original source <i class="bx bx-up-right-arrow-alt"></i></a>`
      : '<span>Check the image path in the journal data file.</span>';
    return `<div class="archive-media"><img src="${safeHref(url)}" alt="${escapeHTML(post.mediaAlt || post.title || 'Journal image')}" loading="lazy"><div class="archive-media-error" hidden><strong>Image could not be loaded.</strong>${fallback}</div></div>`;
  };
  const reader = post => {
    if (post.content) {
      return `<details class="post-reader"><summary><span>Read full field note</span><i class="bx bx-plus" aria-hidden="true"></i></summary><div class="post-reader-content">${formatContent(post.content)}</div></details>`;
    }
    if (post.link) return `<a class="archive-read-link" href="${safeHref(post.link)}" target="_blank" rel="noopener noreferrer">Read article <i class="bx bx-up-right-arrow-alt"></i></a>`;
    return '<span class="archive-read-link archive-read-muted">Short note</span>';
  };

  const ordered = [...posts].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const count = document.querySelector('#blog-count');
  if (count) count.textContent = `${ordered.length} ${ordered.length === 1 ? 'field note' : 'field notes'}`;

  archive.innerHTML = ordered.length ? ordered.map(post => {
    const readTime = escapeHTML(post.readTime || 'Read');
    const external = post.link && !post.content
      ? `<a class="archive-external-link" href="${safeHref(post.link)}" target="_blank" rel="noopener noreferrer">Open article <i class="bx bx-up-right-alt"></i></a>`
      : '';
    return `<article class="archive-post${post.featured ? ' is-featured' : ''}" id="${escapeHTML(post.id || '')}">
      ${media(post)}
      <div class="archive-post-copy">
        <div class="archive-post-meta"><span>${escapeHTML(post.category || 'Field note')}</span><i></i><time datetime="${escapeHTML(post.date || '')}">${escapeHTML(displayDate(post.date))}</time>${post.featured ? '<b class="archive-featured-label">FEATURED</b>' : ''}</div>
        <h2>${escapeHTML(post.title || 'Untitled field note')}</h2>
        <p class="archive-post-excerpt">${escapeHTML(post.excerpt || '')}</p>
        <div class="archive-post-bottom"><span><i class="bx bx-time-five" aria-hidden="true"></i> ${readTime}</span>${external}</div>
        ${post.content ? reader(post) : ''}
      </div>
    </article>`;
  }).join('') : `<div class="empty-work-panel blog-empty-panel"><span class="empty-orbit"><i class="bx bx-notepad"></i></span><span class="empty-kicker">FIELD NOTES / 000</span><h3>No entries published yet.</h3><p>This journal will collect finished reflections and study notes when they are ready to share. No draft or sample article is presented as published work.</p><a class="button button-dark" href="codegenerator.html">Open journal workspace <i class="bx bx-arrow-up-right"></i></a></div>`;

  archive.querySelectorAll('.archive-media img').forEach(image => {
    image.addEventListener('error', () => {
      image.hidden = true;
      const fallback = image.parentElement?.querySelector('.archive-media-error');
      if (fallback) fallback.hidden = false;
    }, { once: true });
  });
})();
