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

// 论文总表在 publications.html 中维护。所属栏目决定分类，列表顺序决定编号。
function initPublications() {
  const search = document.querySelector('#publication-search');
  if (!search) return;

  const groups = [...document.querySelectorAll('.publication-group')];
  const filters = [...document.querySelectorAll('.filter')];
  const status = document.querySelector('#filter-status');
  const empty = document.querySelector('#no-publications');
  const totals = { all: 0 };
  const glyphs = { '2': '²', N: 'ᴺ', p: 'ᵖ' };
  let selectedType = 'all';

  // 只在打开页面时编号一次，搜索和筛选时保留原编号。
  for (const group of groups) {
    const type = group.dataset.type;
    const label = type === 'published' ? 'Published paper' : 'Preprint';
    const papers = group.querySelectorAll('.paper');
    totals[type] = papers.length;
    totals.all += papers.length;

    papers.forEach((paper, index) => {
      const number = paper.querySelector('.paper-number');
      if (number) {
        number.textContent = `${index + 1}.`;
        number.setAttribute('aria-label', `${label} ${index + 1}`);
      }

      // 下载按钮的无障碍名称跟随标题，修改文章题目时只写一次。
      const heading = paper.querySelector('h3')?.cloneNode(true);
      if (!heading) return;
      heading.querySelectorAll('sup').forEach(sup => {
        sup.textContent = glyphs[sup.textContent] || '^' + sup.textContent;
      });
      const title = heading.textContent.trim();
      paper.querySelectorAll('.paper-link').forEach(link => {
        link.setAttribute('aria-label', `${link.textContent.trim()}: ${title}`);
      });
    });
  }

  // Keep the search index independent of the MathJax output and the disclosure label.
  const searchText = new Map();
  for (const paper of document.querySelectorAll('.publication-group .paper')) {
    const text = paper.textContent.replace(paper.querySelector('.paper-abstract')?.textContent || '', '');
    searchText.set(paper, (text + ' ' + (paper.dataset.search || '')).toLowerCase());
  }

  function filterPublications() {
    const terms = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const group of groups) {
      const matchesType = selectedType === 'all' || group.dataset.type === selectedType;
      let visible = 0;
      group.querySelectorAll('.paper').forEach(paper => {
        const text = searchText.get(paper);
        paper.hidden = !matchesType || !terms.every(term => text.includes(term));
        if (!paper.hidden) visible++;
      });
      group.hidden = visible === 0;
      count += visible;
    }
    status.textContent = `Showing ${count} ${count === 1 ? 'paper' : 'papers'}.`;
    empty.hidden = count !== 0;
  }

  for (const button of filters) {
    button.querySelector('span').textContent = totals[button.dataset.filter];
    button.addEventListener('click', () => {
      selectedType = button.dataset.filter;
      for (const other of filters) {
        other.classList.toggle('active', other === button);
        other.setAttribute('aria-pressed', String(other === button));
      }
      filterPublications();
    });
  }
  search.addEventListener('input', filterPublications);
  filterPublications();

  // A link to a particular paper opens its abstract. Ordinary visits keep it folded.
  function revealAbstract() {
    const paper = document.getElementById(location.hash.slice(1));
    const summary = paper?.matches('.paper') && paper.querySelector('.paper-abstract');
    if (summary) summary.open = true;
  }
  revealAbstract();
  window.addEventListener('hashchange', revealAbstract);
}

initPublications();

// 全站共用。正文可直接写 \(…\)、$…$、\[…] 或 $$…$$，无公式时不下载排版引擎。
function initMathJax() {
  const formulas = document.querySelectorAll('[data-tex]');
  if (!formulas.length && !/\\\(|\\\[|\\begin\{|\$[^$]*\$/.test(document.body.textContent)) return;

  const base = 'assets/mathjax-4.1.3/';
  window.MathJax = {
    loader: {
      load: ['a11y/assistive-mml'],
      paths: { mathjax: 'https://cdn.jsdelivr.net/npm/mathjax@4.1.3' },
      source: { 'a11y/assistive-mml': new URL(base + 'a11y/assistive-mml.js', document.baseURI).href }
    },
    tex: {
      inlineMath: { '[+]': [['$', '$']] },
      tags: 'ams'
    },
    output: { displayOverflow: 'scroll' },
    options: {
      menuOptions: { settings: { enrich: false, speech: false, braille: false, assistiveMml: true } }
    },
    startup: {
      pageReady() {
        // Keep each inline fallback legible while the local renderer loads.
        for (const node of formulas) node.textContent = '\\(' + node.dataset.tex + '\\)';
        return MathJax.startup.defaultPageReady();
      }
    }
  };
  const script = document.createElement('script');
  script.id = 'MathJax-script';
  script.src = base + 'tex-svg.js';
  document.head.append(script);
}

initMathJax();
