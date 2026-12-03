(() => {
  'use strict';

  const form = document.querySelector('#generator-form');
  if (!form) return;

  const $ = selector => document.querySelector(selector);
  const contentType = $('#content-type');
  const typeButtons = [...document.querySelectorAll('.type-btn')];
  const output = $('#code-output code');
  const outputTitle = $('#output-title');
  const pasteHelp = $('#paste-help');
  const copyButton = $('#copy-code');
  const downloadButton = $('#download-code');
  const nameInput = $('#name');
  const descriptionInput = $('#description');
  const linkInput = $('#link');
  const initialOutput = '// Fill in the form and select “Generate entry”.';
  let generatedCode = '';
  let activeMode = 'project';

  const modeDetails = {
    project: {
      title: 'Project object', name: 'Project name', description: 'Short description', link: 'Live project link',
      namePlaceholder: 'e.g. Chemistry Syllabus App', descriptionPlaceholder: 'What does it do and why does it matter?', linkPlaceholder: 'https://live-project-link... (optional)',
      context: 'Creates all fields used by the project archive, including cover, category and display label.',
      help: '<strong>Paste location:</strong> <code>js/projects.js</code> → inside the <code>projects</code> array.'
    },
    publication: {
      title: 'Research output object', name: 'Research title', description: 'Short summary', link: 'DOI / source link',
      namePlaceholder: 'e.g. Poster title', descriptionPlaceholder: 'What is this work about?', linkPlaceholder: 'https://doi.org/... (optional)',
      context: 'Use this for verified papers, preprints, posters, conference contributions or theses. A DOI is optional.',
      help: '<strong>Paste location:</strong> <code>js/publications.js</code> → inside the <code>publications</code> array.'
    },
    blog: {
      title: 'Blog post object', name: 'Post title', description: 'Post excerpt', link: 'External article URL',
      namePlaceholder: 'e.g. The questions behind a molecule', descriptionPlaceholder: 'A clear preview that makes readers want to open the note.', linkPlaceholder: 'https://... (optional)',
      context: 'Creates a journal entry with optional long-form writing and an image, video or abstract cover.',
      help: '<strong>Paste location:</strong> <code>js/posts.js</code> → inside the <code>posts</code> array.'
    }
  };

  const value = selector => $(selector)?.value?.trim() ?? '';
  const jsString = item => JSON.stringify(String(item ?? ''));
  const todayLocal = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  };
  const slugFrom = text => String(text || '')
    .toLocaleLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '') || `field-note-${todayLocal()}`;
  const listFrom = text => text.split(',').map(item => item.trim()).filter(Boolean);

  function setMode(mode) {
    activeMode = modeDetails[mode] ? mode : 'project';
    const details = modeDetails[activeMode];
    contentType.value = activeMode;
    typeButtons.forEach(button => {
      const selected = button.dataset.type === activeMode;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('.project-only').forEach(el => el.classList.toggle('hidden-fields', activeMode !== 'project'));
    document.querySelectorAll('.publication-only').forEach(el => el.classList.toggle('hidden-fields', activeMode !== 'publication'));
    document.querySelectorAll('.blog-only').forEach(el => el.classList.toggle('hidden-fields', activeMode !== 'blog'));
    outputTitle.textContent = details.title;
    $('#name-label').textContent = details.name;
    $('#description-label').textContent = details.description;
    $('#link-label').textContent = details.link;
    nameInput.placeholder = details.namePlaceholder;
    descriptionInput.placeholder = details.descriptionPlaceholder;
    linkInput.placeholder = details.linkPlaceholder;
    // Links are optional for all three content types.
    linkInput.required = false;
    $('#form-context').innerHTML = `<i class="bx bx-info-circle"></i><span>${details.context}</span>`;
    pasteHelp.innerHTML = details.help;
    generatedCode = '';
    output.textContent = initialOutput;
    copyButton.disabled = true;
    downloadButton.disabled = true;
  }

  function projectObject() {
    const tech = listFrom(value('#tech'));
    const cover = value('#project-cover') || 'assets/images/project-covers/placeholder.svg';
    return [
      '  {',
      `    name: ${jsString(value('#name'))},`,
      `    cover: ${jsString(cover)},`,
      `    description: ${jsString(value('#description'))},`,
      `    link: ${jsString(value('#link'))},`,
      `    code: ${jsString(value('#code'))},`,
      `    tech: ${JSON.stringify(tech)},`,
      `    icon: ${jsString(value('#icon') || 'bx bx-flask')},`,
      `    category: ${jsString(value('#project-category') || 'other')},`,
      `    kind: ${jsString(value('#project-kind') || 'SELECTED PROJECT')},`,
      `    featured: ${Boolean($('#featured')?.checked)}`,
      '  }'
    ].join('\n');
  }

  function publicationObject() {
    return [
      '  {',
      `    name: ${jsString(value('#name'))},`,
      `    type: ${jsString(value('#type') || 'Paper')},`,
      `    year: ${jsString(value('#year'))},`,
      `    venue: ${jsString(value('#venue'))},`,
      `    description: ${jsString(value('#description'))},`,
      `    link: ${jsString(value('#link'))}`,
      '  }'
    ].join('\n');
  }

  function blogObject() {
    const title = value('#name');
    const mediaType = value('#media-type') || 'none';
    const mediaUrl = value('#media-url');
    return [
      '  {',
      `    id: ${jsString(slugFrom(title))},`,
      `    title: ${jsString(title)},`,
      `    excerpt: ${jsString(value('#description'))},`,
      `    content: ${jsString(value('#blog-content'))},`,
      `    category: ${jsString(value('#blog-category') || 'Field note')},`,
      `    date: ${jsString(value('#blog-date') || todayLocal())},`,
      `    readTime: ${jsString(value('#blog-read-time') || '3 min read')},`,
      `    featured: ${Boolean($('#blog-featured')?.checked)},`,
      `    mediaType: ${jsString(mediaType)},`,
      `    mediaUrl: ${jsString(mediaType === 'none' ? '' : mediaUrl)},`,
      `    mediaAlt: ${jsString(value('#media-alt') || title)},`,
      `    link: ${jsString(value('#link'))}`,
      '  }'
    ].join('\n');
  }

  function generate(event) {
    event.preventDefault();
    if (!nameInput.value.trim()) {
      nameInput.focus();
      nameInput.setCustomValidity('Please add a title or name first.');
      nameInput.reportValidity();
      return;
    }
    nameInput.setCustomValidity('');
    const builders = { project: projectObject, publication: publicationObject, blog: blogObject };
    generatedCode = builders[activeMode]();
    output.textContent = generatedCode;
    copyButton.disabled = false;
    downloadButton.disabled = false;
  }

  async function copyGenerated() {
    if (!generatedCode) {
      output.textContent = initialOutput;
      return;
    }
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(generatedCode);
        copied = true;
      } else {
        const temporary = document.createElement('textarea');
        temporary.value = generatedCode;
        temporary.setAttribute('readonly', '');
        temporary.style.position = 'fixed';
        temporary.style.opacity = '0';
        document.body.appendChild(temporary);
        temporary.select();
        copied = document.execCommand('copy');
        temporary.remove();
      }
    } catch (error) {
      copied = false;
    }
    copyButton.innerHTML = copied ? '<i class="bx bx-check"></i> Copied' : '<i class="bx bx-error"></i> Select code';
    if (copied) window.setTimeout(() => { copyButton.innerHTML = '<i class="bx bx-copy"></i> Copy'; }, 1600);
    else output.focus?.();
  }

  function downloadGenerated() {
    if (!generatedCode) return;
    const fileContent = `// Generated by SMK Farabi Portfolio Content Studio\n// Paste this object into the array shown below.\n\n${generatedCode}\n`;
    const blob = new Blob([fileContent], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const stem = slugFrom(value('#name')).slice(0, 64) || 'portfolio-entry';
    anchor.href = url;
    anchor.download = `${activeMode}-${stem}.js`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  typeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.type)));
  form.addEventListener('submit', generate);
  copyButton.addEventListener('click', copyGenerated);
  downloadButton.addEventListener('click', downloadGenerated);
  nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));

  const menuButton = $('#menu-icon');
  const navbar = document.querySelector('.navbar');
  if (menuButton && navbar) menuButton.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    const icon = menuButton.querySelector('i');
    if (icon) icon.className = isOpen ? 'bx bx-x' : 'bx bx-menu';
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible', 'is-visible'));
  }

  copyButton.disabled = true;
  downloadButton.disabled = true;
  setMode('project');
})();
