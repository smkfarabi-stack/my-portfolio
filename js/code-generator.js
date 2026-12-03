const form = document.querySelector('#generator-form');
const contentType = document.querySelector('#content-type');
const typeButtons = document.querySelectorAll('.type-btn');
const projectOnly = document.querySelectorAll('.project-only');
const publicationOnly = document.querySelectorAll('.publication-only');
const blogOnly = document.querySelectorAll('.blog-only');
const output = document.querySelector('#code-output code');
const outputTitle = document.querySelector('#output-title');
const pasteHelp = document.querySelector('#paste-help');
const copyButton = document.querySelector('#copy-code');
const nameLabel = document.querySelector('#name-label');
const descriptionLabel = document.querySelector('#description-label');
const linkLabel = document.querySelector('#link-label');
const formContext = document.querySelector('#form-context');
const nameInput = document.querySelector('#name');
const linkInput = document.querySelector('#link');

const modeDetails = {
  project: {
    title: 'Project object', name: 'Project name', description: 'Short description', link: 'Main link',
    namePlaceholder: 'e.g. Chemistry Syllabus App', descriptionPlaceholder: 'What does it do and why does it matter?', linkPlaceholder: 'https://live-project-link...',
    context: 'Projects appear in the selected-builds section.',
    help: '<strong>Paste location:</strong> <code>js/projects.js</code> → inside the <code>projects</code> array.'
  },
  publication: {
    title: 'Research object', name: 'Title', description: 'Short summary', link: 'Source / DOI link',
    namePlaceholder: 'e.g. Poster title', descriptionPlaceholder: 'What is this work about?', linkPlaceholder: 'https://doi.org/... or https://...',
    context: 'Only add verified papers, posters, preprints or related outputs.',
    help: '<strong>Paste location:</strong> <code>js/publications.js</code> → inside the <code>publications</code> array.'
  },
  blog: {
    title: 'Blog post object', name: 'Post title', description: 'Post excerpt', link: 'Full article URL (optional)',
    namePlaceholder: 'e.g. The questions behind a molecule', descriptionPlaceholder: 'A two-sentence preview that makes readers want to open the note.', linkPlaceholder: 'blog/my-post.html or https://...',
    context: 'Posts feed the journal: newest notes float left and your featured story appears on the right.',
    help: '<strong>Paste location:</strong> <code>js/posts.js</code> → inside the <code>posts</code> array.'
  }
};

function setMode(mode) {
  const details = modeDetails[mode] || modeDetails.project;
  contentType.value = mode;
  typeButtons.forEach(button => button.classList.toggle('active', button.dataset.type === mode));
  projectOnly.forEach(el => el.classList.toggle('hidden-fields', mode !== 'project'));
  publicationOnly.forEach(el => el.classList.toggle('hidden-fields', mode !== 'publication'));
  blogOnly.forEach(el => el.classList.toggle('hidden-fields', mode !== 'blog'));
  outputTitle.textContent = details.title;
  nameLabel.textContent = details.name;
  descriptionLabel.textContent = details.description;
  linkLabel.textContent = details.link;
  nameInput.placeholder = details.namePlaceholder;
  document.querySelector('#description').placeholder = details.descriptionPlaceholder;
  linkInput.placeholder = details.linkPlaceholder;
  linkInput.required = mode !== 'blog';
  formContext.innerHTML = `<i class="bx bx-info-circle"></i><span>${details.context}</span>`;
  pasteHelp.innerHTML = details.help;
}

typeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.type)));

function jsString(value) { return JSON.stringify(value ?? ''); }
function postIdFrom(title) { return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'new-field-note'; }

form.addEventListener('submit', event => {
  event.preventDefault();
  const mode = contentType.value;
  const name = nameInput.value.trim();
  const description = document.querySelector('#description').value.trim();
  const link = linkInput.value.trim();
  let object;
  if (mode === 'project') {
    object = ['  {', `    name: ${jsString(name)},`, `    description: ${jsString(description)},`, `    link: ${jsString(link)},`, `    code: ${jsString(document.querySelector('#code').value.trim())},`, `    tech: [${document.querySelector('#tech').value.split(',').map(v => v.trim()).filter(Boolean).map(jsString).join(', ')}],`, `    icon: ${jsString(document.querySelector('#icon').value.trim() || 'bx bx-flask')},`, `    featured: ${document.querySelector('#featured').checked}`, '  }'].join('\n');
  } else if (mode === 'publication') {
    object = ['  {', `    name: ${jsString(name)},`, `    type: ${jsString(document.querySelector('#type').value)},`, `    year: ${jsString(document.querySelector('#year').value.trim())},`, `    venue: ${jsString(document.querySelector('#venue').value.trim())},`, `    description: ${jsString(description)},`, `    link: ${jsString(link)}`, '  }'].join('\n');
  } else {
    const date = document.querySelector('#blog-date').value || new Date().toISOString().slice(0, 10);
    object = ['  {', `    id: ${jsString(postIdFrom(name))},`, `    title: ${jsString(name)},`, `    excerpt: ${jsString(description)},`, `    content: ${jsString(document.querySelector('#blog-content').value.trim())},`, `    category: ${jsString(document.querySelector('#blog-category').value.trim() || 'Field note')},`, `    date: ${jsString(date)},`, `    readTime: ${jsString(document.querySelector('#blog-read-time').value.trim() || '3 min read')},`, `    featured: ${document.querySelector('#blog-featured').checked},`, `    mediaType: ${jsString(document.querySelector('#media-type').value)},`, `    mediaUrl: ${jsString(document.querySelector('#media-url').value.trim())},`, `    link: ${jsString(link)}`, '  }'].join('\n');
  }
  output.textContent = object;
});

copyButton.addEventListener('click', async () => {
  const code = output.textContent;
  if (!code || code.startsWith('// Your generated')) return;
  try {
    await navigator.clipboard.writeText(code);
    copyButton.innerHTML = '<i class="bx bx-check"></i> Copied';
    setTimeout(() => { copyButton.innerHTML = '<i class="bx bx-copy"></i> Copy'; }, 1500);
  } catch { copyButton.innerHTML = '<i class="bx bx-error"></i> Select & Copy'; }
});

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const menuButton = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
if (menuButton && navbar) menuButton.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  const icon = menuButton.querySelector('i');
  if (icon) icon.className = isOpen ? 'bx bx-x' : 'bx bx-menu';
});

setMode('project');
