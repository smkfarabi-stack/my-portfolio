(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const header = $('.header');
  const menuButton = $('#menu-icon');
  const navbar = $('.navbar');
  const progressBar = $('#scroll-progress-bar');
  const toast = $('#toast');

  // Mobile navigation
  if (menuButton && navbar) {
    menuButton.addEventListener('click', () => {
      const isOpen = navbar.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      const icon = $('i', menuButton);
      if (icon) icon.className = isOpen ? 'bx bx-x' : 'bx bx-menu';
    });
    $$('.navbar a').forEach(link => link.addEventListener('click', () => {
      navbar.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      const icon = $('i', menuButton);
      if (icon) icon.className = 'bx bx-menu';
    }));
  }

  // Scroll state and reading progress
  let scrollTicking = false;
  const updateScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
    scrollTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScroll);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScroll();

  // Scroll reveal: graceful fallback for browsers without IntersectionObserver
  const revealItems = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Active navigation state
  const navLinks = $$('.navbar a[href^="#"]');
  const observedSections = navLinks.map(link => $(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    observedSections.forEach(section => sectionObserver.observe(section));
  }

  // Small rotating research keywords
  const rotatingWord = $('#rotating-word');
  const words = ['molecules', 'new reactions', 'drug design', 'chemical data'];
  if (rotatingWord && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let wordIndex = 0;
    window.setInterval(() => {
      wordIndex = (wordIndex + 1) % words.length;
      rotatingWord.classList.add('word-out');
      window.setTimeout(() => {
        rotatingWord.textContent = words[wordIndex];
        rotatingWord.classList.remove('word-out');
      }, 220);
    }, 2600);
  }

  // Project cards, archive, search and category filters
  const projectContainers = [$('#project-preview'), $('#all-projects')].filter(Boolean);
  const searchInput = $('#project-search');
  const filterButtons = $$('.filter-btn');
  let activeFilter = 'all';
  let searchTerm = '';

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const projectCoverFallback = 'assets/images/project-covers/placeholder.svg';
  const projectCover = project => project.cover || projectCoverFallback;
  const bindProjectCoverFallbacks = container => {
    if (!container) return;
    $$('.project-card-cover img, .project-thumb img, .work-detail-visual img', container).forEach(image => {
      image.addEventListener('error', () => {
        if (image.dataset.fallbackApplied) return;
        image.dataset.fallbackApplied = 'true';
        image.src = projectCoverFallback;
      }, { once: true });
    });
  };
  const renderProject = project => {
    const tags = (project.tech || []).map(tag => `<span>${escapeHTML(tag)}</span>`).join('');
    const links = [
      project.link ? `<a href="${escapeHTML(project.link)}" target="_blank" rel="noopener noreferrer">Open project <i class="bx bx-up-right-arrow-alt"></i></a>` : '',
      project.code && project.code !== project.link ? `<a href="${escapeHTML(project.code)}" target="_blank" rel="noopener noreferrer">Source code <i class="bx bx-code-alt"></i></a>` : ''
    ].filter(Boolean).join('');
    return `<article class="project-card" data-category="${escapeHTML(project.category || 'other')}" data-search="${escapeHTML(`${project.name} ${project.description} ${(project.tech || []).join(' ')}`.toLowerCase())}">
      <div class="project-card-cover"><img src="${escapeHTML(projectCover(project))}" alt="Visual cover for ${escapeHTML(project.name)}" loading="lazy"><span class="project-card-cover-tag">${escapeHTML(project.kind || 'SELECTED PROJECT')}</span><span class="project-card-cover-icon"><i class="${escapeHTML(project.icon || 'bx bx-flask')}"></i></span></div>
      <div class="project-card-copy"><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description)}</p><div class="project-tags">${tags}</div><div class="project-links">${links || '<span class="project-kind">DETAILS IN CV</span>'}</div></div></article>`;
  };

  const projectPreview = $('#project-preview');
  const projectFeature = $('#project-feature');
  const renderProjectThumb = (project, index) => `<button class="work-tile project-thumb" type="button" data-project-index="${index}" aria-label="View ${escapeHTML(project.name)}" aria-pressed="false"><img src="${escapeHTML(projectCover(project))}" alt="" loading="lazy"><span class="work-tile-shade"></span><span class="work-tile-caption"><small>${escapeHTML(project.kind || 'SELECTED PROJECT')}</small><b>${escapeHTML(project.name)}</b></span><span class="work-tile-number">${String(index + 1).padStart(2, '0')}</span></button>`;
  const showProjectFeature = project => {
    if (!projectFeature || !project) return;
    const tags = (project.tech || []).map(tag => `<span>${escapeHTML(tag)}</span>`).join('');
    const links = [
      project.link ? `<a class="feature-open" href="${escapeHTML(project.link)}" target="_blank" rel="noopener noreferrer">Open project <i class="bx bx-up-right-alt"></i></a>` : '',
      project.code && project.code !== project.link ? `<a class="feature-open feature-source" href="${escapeHTML(project.code)}" target="_blank" rel="noopener noreferrer">Source code <i class="bx bx-code-alt"></i></a>` : ''
    ].filter(Boolean).join('');
    projectFeature.innerHTML = `<div class="work-detail-visual"><img src="${escapeHTML(projectCover(project))}" alt="Visual cover for ${escapeHTML(project.name)}"></div><div class="work-detail-copy"><div class="feature-eyebrow"><span>${escapeHTML(project.kind || 'SELECTED PROJECT')}</span><i></i><span>SELECTED BUILD</span></div><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description)}</p><div class="feature-tags">${tags}</div><div class="work-detail-actions">${links || '<span class="feature-open">Project details available on request</span>'}</div></div>`;
    bindProjectCoverFallbacks(projectFeature);
  };
  if (projectPreview && projectFeature && typeof projects !== 'undefined') {
    projectPreview.innerHTML = projects.map(renderProjectThumb).join('');
    bindProjectCoverFallbacks(projectPreview);
    const initialProject = projects.findIndex(project => project.featured);
    const selectProject = index => {
      const project = projects[index];
      if (!project) return;
      $$('.project-thumb', projectPreview).forEach((button, buttonIndex) => {
        const selected = buttonIndex === index;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      showProjectFeature(project);
    };
    selectProject(initialProject >= 0 ? initialProject : 0);
    projectPreview.addEventListener('click', event => {
      const button = event.target.closest('.project-thumb');
      if (button) selectProject(Number(button.dataset.projectIndex));
    });
  } else {
    projectContainers.forEach(container => {
      if (typeof projects !== 'undefined') {
        container.innerHTML = projects.map(renderProject).join('');
        bindProjectCoverFallbacks(container);
      }
    });
  }

  const applyProjectFilters = () => {
    const allCards = $$('.project-card');
    let visibleCount = 0;
    allCards.forEach(card => {
      const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
      const matchesSearch = !searchTerm || (card.dataset.search || '').includes(searchTerm);
      const visible = matchesCategory && matchesSearch;
      card.classList.toggle('is-hidden', !visible);
      if (visible) visibleCount++;
    });
    const count = $('#project-result-count');
    if (count) count.textContent = `${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'} shown`;
    const archiveCount = $('#archive-result-count');
    if (archiveCount) archiveCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'result' : 'results'}`;
    const empty = $('#project-empty-state');
    if (empty) empty.hidden = visibleCount !== 0;
  };
  filterButtons.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
    applyProjectFilters();
  }));
  if (searchInput) searchInput.addEventListener('input', () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    applyProjectFilters();
  });
  applyProjectFilters();


  // Selected coursework archive: year filters and live search.
  const courseCards = $$('.course-card');
  const courseFilterButtons = $$('.course-filter-btn');
  const courseSearchInput = $('#course-search');
  const courseGroups = $$('[data-course-group]');
  const courseEmptyState = $('#course-empty-state');
  const courseResultCount = $('#course-result-count');
  const courseResultLabel = $('#course-result-label');
  let activeCourseYear = 'all';
  let courseSearchTerm = '';

  const applyCourseFilters = () => {
    let visibleCount = 0;
    courseCards.forEach(card => {
      const matchesYear = activeCourseYear === 'all' || card.dataset.courseYear === activeCourseYear;
      const matchesSearch = !courseSearchTerm || (card.dataset.search || card.textContent.toLowerCase()).toLowerCase().includes(courseSearchTerm);
      const visible = matchesYear && matchesSearch;
      card.classList.toggle('is-hidden', !visible);
      if (visible) visibleCount += 1;
    });
    courseGroups.forEach(group => {
      const hasVisible = $$('.course-card:not(.is-hidden)', group).length > 0;
      group.hidden = !hasVisible;
      // Keep the archive compact by default; expand matching groups during filtering/search.
      if (courseSearchTerm || activeCourseYear !== 'all') {
        group.open = hasVisible;
      } else {
        group.open = group.dataset.courseGroup === '3';
      }
    });
    if (courseResultCount) courseResultCount.textContent = String(visibleCount);
    if (courseResultLabel) {
      const yearLabel = activeCourseYear === 'all' ? 'all academic years' : `Part ${['I', 'II', 'III', 'IV'][Number(activeCourseYear) - 1]}`;
      courseResultLabel.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'course' : 'courses'} · ${yearLabel}`;
    }
    if (courseEmptyState) courseEmptyState.hidden = visibleCount !== 0;
  };

  courseFilterButtons.forEach(button => button.addEventListener('click', () => {
    activeCourseYear = button.dataset.courseFilter || 'all';
    courseFilterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    applyCourseFilters();
  }));
  if (courseSearchInput) courseSearchInput.addEventListener('input', () => {
    courseSearchTerm = courseSearchInput.value.trim().toLowerCase();
    applyCourseFilters();
  });
  if (courseCards.length) applyCourseFilters();

  // Publication archive renderer: only verified entries supplied in publications.js are shown.
  const publicationContainers = [$('#publication-preview'), $('#all-publications')].filter(Boolean);
  const renderPublication = item => {
    const meta = [item.type || 'Research output', item.year, item.venue].filter(Boolean).map(escapeHTML).join(' · ');
    return `<article class="publication-card"><div class="pub-card-mark"><span class="pub-mark"><i class="bx bx-file-blank"></i></span><span class="pub-type-label">${escapeHTML(item.type || 'Research output')}</span></div><div class="publication-card-copy"><div class="pub-meta">${meta}</div><h3>${escapeHTML(item.name || 'Untitled research output')}</h3><p>${escapeHTML(item.description || '')}</p>${item.link ? `<a class="text-link" href="${escapeHTML(item.link)}" target="_blank" rel="noopener noreferrer">View DOI / source <i class="bx bx-up-right-alt"></i></a>` : '<span class="publication-no-link">Source link not supplied</span>'}</div></article>`;
  };
  publicationContainers.forEach(container => {
    const items = typeof publications !== 'undefined' ? publications : [];
    if (items.length) {
      container.innerHTML = items.map(renderPublication).join('');
    } else if (container.id === 'all-publications') {
      container.innerHTML = `<div class="publication-empty"><div class="publication-empty-symbol"><i class="bx bx-book-open"></i></div><div class="publication-empty-copy"><span class="empty-kicker">A RECORD IN PROGRESS</span><h3>No verified outputs yet.</h3><p>This archive is reserved for completed and verifiable academic work: papers, preprints, posters, conference contributions and theses. Research interests remain separate from published outputs.</p><a class="button button-dark" href="codegenerator.html"><i class="bx bx-plus"></i> Add a verified entry</a></div></div>`;
    }
  });
  const publicationCount = $('#publication-count');
  if (publicationCount) publicationCount.textContent = String(typeof publications !== 'undefined' ? publications.length : 0);

  // Certificate spotlight: the rail shows first-page previews; the chosen document opens large.
  const credentialDialog = $('#credential-dialog');
  const credentialTitle = $('#credential-dialog-title');
  const credentialMeta = $('#credential-dialog-meta');
  const credentialLink = $('#credential-dialog-link');
  const credentialMedia = $('#credential-dialog-media');
  const credentialClose = $('#credential-dialog-close');
  const certificateButtons = $$('.certificate-thumb');
  const certificateFeature = $('#certificate-feature');
  const closeCredentialDialog = () => {
    if (credentialDialog?.open) credentialDialog.close();
  };
  const openCertificate = certificate => {
    const { certificateTitle, certificateIssuer, certificateDate, certificateType, certificateSrc } = certificate;
    if (!certificateSrc) return;
    if (!credentialDialog || !credentialTitle || !credentialMeta || !credentialLink || !credentialMedia) {
      window.open(certificateSrc, '_blank', 'noopener');
      return;
    }
    credentialTitle.textContent = certificateTitle || 'Credential';
    credentialMeta.textContent = [certificateIssuer, certificateDate].filter(Boolean).join(' · ');
    credentialLink.href = certificateSrc;
    credentialMedia.replaceChildren();
    const media = document.createElement(certificateType === 'pdf' ? 'iframe' : 'img');
    if (certificateType === 'pdf') {
      media.src = `${certificateSrc}#view=FitH`;
      media.title = certificateTitle || 'Certificate preview';
    } else {
      media.src = certificateSrc;
      media.alt = certificateTitle || 'Certificate preview';
    }
    credentialMedia.append(media);
    credentialDialog.showModal();
  };
  const selectCertificate = button => {
    if (!button || !certificateFeature) return;
    certificateButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    const { certificateTitle, certificateIssuer, certificateDate, certificatePreview, certificateType, certificateSrc } = button.dataset;
    certificateFeature.dataset.certificateTitle = certificateTitle || '';
    certificateFeature.dataset.certificateIssuer = certificateIssuer || '';
    certificateFeature.dataset.certificateDate = certificateDate || '';
    certificateFeature.dataset.certificateType = certificateType || '';
    certificateFeature.dataset.certificateSrc = certificateSrc || '';
    certificateFeature.innerHTML = `<div class="feature-media"><img src="${escapeHTML(certificatePreview || '')}" alt="First-page preview of ${escapeHTML(certificateTitle || 'certificate')}"></div><div class="feature-copy"><div class="feature-eyebrow"><span>${certificateType === 'pdf' ? 'PDF · FIRST PAGE' : 'IMAGE CERTIFICATE'}</span><i></i><span>SELECTED</span></div><h3>${escapeHTML(certificateTitle || 'Certificate')}</h3><p>${escapeHTML([certificateIssuer, certificateDate].filter(Boolean).join(' · '))}</p><span class="feature-open">Open original <i class="bx bx-up-right-arrow-alt"></i></span></div>`;
  };
  certificateButtons.forEach(button => button.addEventListener('click', () => selectCertificate(button)));
  if (certificateFeature) {
    selectCertificate($('.certificate-thumb.is-selected') || certificateButtons[0]);
    const openSelectedCertificate = () => openCertificate(certificateFeature.dataset);
    certificateFeature.addEventListener('click', openSelectedCertificate);
    certificateFeature.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openSelectedCertificate(); }
    });
  }
  credentialClose?.addEventListener('click', closeCredentialDialog);
  credentialDialog?.addEventListener('click', event => {
    const bounds = credentialDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeCredentialDialog();
  });

  // Field-note preview: data lives in js/posts.js so a new post only needs one object.
  const recentPosts = $('#recent-posts');
  const featuredPost = $('#featured-post');
  const formatPostDate = value => {
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? String(value || '') : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  };
  const postHref = post => post.link || `blog.html#${encodeURIComponent(post.id || '')}`;
  if (typeof posts !== 'undefined' && (recentPosts || featuredPost)) {
    const sortedPosts = [...posts].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const featured = sortedPosts.find(post => post.featured) || sortedPosts[0];
    const latest = sortedPosts.filter(post => post !== featured).slice(0, 3);
    if (recentPosts) {
      recentPosts.innerHTML = latest.map(post => `<a class="recent-post" href="${escapeHTML(postHref(post))}" ${post.link ? 'target="_blank" rel="noopener noreferrer"' : ''}><div class="recent-post-meta"><span>${escapeHTML(post.category || 'Field note')}</span><i></i><span>${escapeHTML(formatPostDate(post.date))}</span></div><h3>${escapeHTML(post.title)}</h3><p>${escapeHTML(post.excerpt)}</p><span class="recent-post-arrow"><i class="bx bx-right-arrow-alt"></i></span></a>`).join('') || '<p class="body-copy">New field notes are in progress.</p>';
    }
    if (featuredPost && featured) {
      const hasImage = featured.mediaType === 'image' && featured.mediaUrl;
      featuredPost.classList.toggle('has-media', Boolean(hasImage));
      if (hasImage) {
        const safeUrl = encodeURI(String(featured.mediaUrl)).replace(/["'\\]/g, char => encodeURIComponent(char));
        featuredPost.style.setProperty('--post-image', `url("${safeUrl}")`);
      }
      featuredPost.innerHTML = `${featured.mediaType === 'video' ? '<span class="featured-note-video"><i class="bx bx-play"></i></span>' : ''}<div class="featured-note-meta"><span>FEATURED / ${escapeHTML(featured.category || 'Field note')}</span><i></i><span>${escapeHTML(formatPostDate(featured.date))}</span></div><h3>${escapeHTML(featured.title)}</h3><p>${escapeHTML(featured.excerpt)}</p><a class="button" href="${escapeHTML(postHref(featured))}" ${featured.link ? 'target="_blank" rel="noopener noreferrer"' : ''}>Read the note <i class="bx bx-right-arrow-alt"></i></a>`;
    }
  }

  // Journal spotlight on the home page.
  const journalPreview = $('#journal-preview');
  const journalFeature = $('#journal-feature');
  if (typeof posts !== 'undefined' && journalPreview && journalFeature) {
    const orderedPosts = [...posts].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    if (!orderedPosts.length) {
      journalPreview.innerHTML = '';
      journalFeature.innerHTML = `<div class="empty-feature"><span class="empty-orbit"><i class="bx bx-notepad"></i></span><span class="empty-kicker">FIELD NOTES / 000</span><h3>No entries published yet.</h3><p>This space will be updated when a finished journal entry is ready to share.</p><a class="text-link" href="codegenerator.html">Journal workspace <i class="bx bx-up-right-alt"></i></a></div>`;
    } else {
      journalPreview.innerHTML = orderedPosts.map((post, index) => `<button class="showcase-thumb journal-thumb" type="button" data-post-index="${index}" aria-pressed="false"><span class="showcase-thumb-number">${String(index + 1).padStart(2, '0')}</span><span><small>${escapeHTML(post.category || 'Field note')} · ${escapeHTML(formatPostDate(post.date))}</small><b>${escapeHTML(post.title)}</b></span></button>`).join('');
    }
    const selectJournalPost = index => {
      const post = orderedPosts[index];
      if (!post) return;
      $$('.journal-thumb', journalPreview).forEach((button, buttonIndex) => {
        const selected = buttonIndex === index;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      const hasJournalImage = post.mediaType === 'image' && String(post.mediaUrl || '').trim();
      const imageSource = post.mediaSource || post.link || postHref(post);
      const visual = hasJournalImage
        ? `<div class="feature-visual"><img src="${escapeHTML(post.mediaUrl)}" alt="${escapeHTML(post.mediaAlt || post.title || 'Journal image')}" loading="lazy" referrerpolicy="no-referrer"><div class="feature-image-error" hidden><strong>Image could not be loaded.</strong><a href="${escapeHTML(imageSource)}" target="_blank" rel="noopener noreferrer">Open original source <i class="bx bx-up-right-arrow-alt"></i></a></div></div>`
        : `<div class="feature-visual"><div class="feature-art-word">Notes<span>FIELD JOURNAL</span></div></div>`;
      const link = post.link ? `<a class="feature-open" href="${escapeHTML(post.link)}" target="_blank" rel="noopener noreferrer">Read article <i class="bx bx-up-right-arrow-alt"></i></a>` : `<a class="feature-open" href="${escapeHTML(postHref(post))}">Read field note <i class="bx bx-right-arrow-alt"></i></a>`;
      journalFeature.innerHTML = `${visual}<div class="feature-copy"><div class="feature-eyebrow"><span>${escapeHTML(post.category || 'Field note')}</span><i></i><span>${escapeHTML(formatPostDate(post.date))}</span></div><h3>${escapeHTML(post.title)}</h3><p>${escapeHTML(post.excerpt)}</p>${link}</div>`;
      const journalImage = journalFeature.querySelector('.feature-visual img');
      if (journalImage) journalImage.addEventListener('error', () => {
        journalImage.hidden = true;
        const fallback = journalFeature.querySelector('.feature-image-error');
        if (fallback) fallback.hidden = false;
      }, { once: true });
    };
    if (orderedPosts.length) {
      selectJournalPost(Math.max(0, orderedPosts.findIndex(post => post.featured)));
      journalPreview.addEventListener('click', event => {
        const button = event.target.closest('.journal-thumb');
        if (button) selectJournalPost(Number(button.dataset.postIndex));
      });
    }
  }

  // Research spotlight: directions are intentionally framed as interests, not claims of completed work.
  const researchShowcase = $('#research-showcase');
  const researchFeature = $('#research-feature');
  const researchButtons = $$('.research-thumb');
  if (researchShowcase && researchFeature && researchButtons.length) {
    const selectResearchDirection = button => {
      if (!button) return;
      researchButtons.forEach(item => item.classList.toggle('is-selected', item === button));
      const tags = String(button.dataset.researchTags || '').split('|').filter(Boolean).map(tag => `<span>${escapeHTML(tag)}</span>`).join('');
      researchFeature.innerHTML = `<div class="feature-visual research-visual"><span class="research-feature-icon"><i class="${escapeHTML(button.dataset.researchIcon || 'bx bx-atom')}"></i></span></div><div class="feature-copy"><div class="feature-eyebrow"><span>${escapeHTML(button.dataset.researchIndex || 'RESEARCH')}</span><i></i><span>ACADEMIC DIRECTION</span></div><h3>${escapeHTML(button.dataset.researchTitle || '')}</h3><p>${escapeHTML(button.dataset.researchCopy || '')}</p><div class="feature-tags">${tags}</div></div>`;
    };
    selectResearchDirection($('.research-thumb.is-selected') || researchButtons[0]);
    researchShowcase.addEventListener('click', event => {
      const button = event.target.closest('.research-thumb');
      if (button) selectResearchDirection(button);
    });
  }

  // Clipboard helper and small accessible toast
  let toastTimer;
  const showToast = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2300);
  };
  const copyEmailButton = $('#copy-email');
  if (copyEmailButton) copyEmailButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('smkfarabi@gmail.com');
      showToast('Email address copied.');
    } catch {
      showToast('Please copy: smkfarabi@gmail.com');
    }
  });

  // Contact form uses the visitor's default mail application (no backend implied).
  const contactForm = $('#contact-form');
  if (contactForm) contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:smkfarabi@gmail.com?subject=${subject}&body=${body}`;
  });

  const year = $('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
