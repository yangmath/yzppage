// Support bookmarks to sections of the original single-page site.
if (document.querySelector('.hero') && location.hash) {
  const legacyPages = new Map([
    ['#about', 'about.html'],
    ['#research', 'research.html'],
    ['#activities', 'academic-life.html'],
    ['#teaching', 'teaching.html'],
    ['#apde-seminar', 'pde-seminar.html'],
    ['#next-talk', 'pde-seminar.html'],
    ['#past-talks', 'pde-seminar.html#seminar-2026']
  ]);
  const destination = legacyPages.get(location.hash);
  if (destination) location.replace(destination);
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('span').textContent = '＋';
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  menuButton.querySelector('span').textContent = open ? '−' : '＋';
});
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
const filters = [...document.querySelectorAll('.filter')];
const papers = [...document.querySelectorAll('.paper')];
const search = document.querySelector('#publication-search');
let selectedType = 'all';
function filterPublications() {
  const terms = (search?.value || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  papers.forEach(paper => {
    const matchesType = selectedType === 'all' || paper.dataset.type === selectedType;
    const text = (paper.textContent + ' ' + (paper.dataset.search || '')).toLowerCase();
    paper.hidden = !matchesType || !terms.every(term => text.includes(term));
    if (!paper.hidden) count++;
  });
  document.querySelectorAll('.publication-group').forEach(group => {
    group.hidden = ![...group.querySelectorAll('.paper')].some(paper => !paper.hidden);
  });
  const status = document.querySelector('#filter-status');
  if (status) status.textContent = `Showing ${count} ${count === 1 ? 'paper' : 'papers'}.`;
  const empty = document.querySelector('#no-publications');
  if (empty) empty.hidden = count !== 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  selectedType = button.dataset.filter;
  filters.forEach(other => {
    const active = other === button;
    other.classList.toggle('active', active);
    other.setAttribute('aria-pressed', String(active));
  });
  filterPublications();
}));
search?.addEventListener('input', filterPublications);
