const projects = document.querySelector('.projects');
const cursor = document.querySelector('.cursor');
const cursorLabel = cursor.querySelector('span');
const mobileLayout = window.matchMedia('(max-width: 1279px)');

function hideCursor() {
  cursor.hidden = true;
  document.body.classList.remove('has-cursor');
}

function showCursor(target, x, y) {
  if (!target || mobileLayout.matches) {
    hideCursor();
    return;
  }
  const label = target.dataset.pointer;
  if (cursorLabel.textContent !== label) cursorLabel.textContent = label;
  cursor.hidden = false;
  cursor.style.left = x + 'px';
  cursor.style.top = y + 'px';
  cursor.classList.toggle('flip', x + cursorLabel.offsetWidth + 40 > document.documentElement.clientWidth);
  document.body.classList.add('has-cursor');
}

document.addEventListener('pointermove', event => {
  const target = event.pointerType === 'mouse' ? event.target.closest('[data-pointer]') : null;
  showCursor(target, event.clientX, event.clientY);
});
document.addEventListener('pointerout', event => {
  if (!(event.relatedTarget instanceof Element) || !event.relatedTarget.closest('[data-pointer]')) hideCursor();
});
window.addEventListener('scroll', () => {
  if (cursor.hidden) return;
  const x = parseFloat(cursor.style.left);
  const y = parseFloat(cursor.style.top);
  showCursor(document.elementFromPoint(x, y)?.closest('[data-pointer]'), x, y);
}, { passive: true });
window.addEventListener('blur', hideCursor);
window.addEventListener('pagehide', hideCursor);
mobileLayout.addEventListener('change', hideCursor);

const assets = 'assets/var5/';
const caseDetails = {
  drinks: {
    image: assets + 'kvass-cover-knights.webp',
    tags: '2026 · Упаковка · ИИ-фотосессия',
    description: 'Упаковка и имиджевая кампания для HT Reviews. Четыре вкуса кваса стали рыцарями Великого турнира вкусов.',
    task: 'Разработать концепт мерча для HT Reviews — серию упаковок для четырёх вкусов кваса. Собрать их в одну коллекцию и придумать визуальную историю, которая продолжится за пределами банки.',
    solution: 'Я придумала Великий турнир вкусов. У каждого вкуса появились своё королевство и свой рыцарь. Один сюжет связал дизайн этикеток, образы персонажей и имиджевую съёмку.',
    story: '#drinks-story',
  },
  studyspace: {
    description: 'Персональный планер, который собирает курсы в одну очередь и сразу показывает следующий урок.',
    task: 'Мои учебные материалы хранились на разных платформах и в облаке. Нужен был личный планер, в котором легко собрать курсы, видеть прогресс и возвращаться к учёбе с того места, где остановилась.',
    solution: 'Я спроектировала экран «Сегодня», библиотеку и страницу курса. В центре сценария — следующий урок с быстрым доступом к видео и конспекту. Добавила фильтры по направлениям, прогресс и пакетный импорт уроков.',
    tags: 'Личный проект · Продуктовый дизайн',
    story: '#studyspace-story',
  },
  brand: {
    description: 'Обновила фирменный стиль YUMAPOS и собрала правила его применения в брендбук.',
    image: assets + 'home-imgImage48.png',
  },
  tilda: {
    description: 'Проектирую и собираю на Tilda обновлённые страницы сайта YUMAPOS.',
    image: assets + 'home-imgImage412.png',
  },
};

const projectCards = Array.from(projects.childNodes);
const projectLabel = projects.getAttribute('aria-label');
const portfolioTitle = document.title;
const caseLinks = new Map(Array.from(projects.querySelectorAll('a[href^="?case="]'), link => [
  new URL(link.href).searchParams.get('case'), link,
]));
let activeCase = null;

function caseFor(url) {
  const id = url.searchParams.get('case');
  const caseId = id === 'site' ? 'tilda' : id;
  return caseLinks.has(caseId) ? caseId : null;
}

function renderCase(caseId) {
  const link = caseLinks.get(caseId);
  const detail = caseDetails[caseId];
  const isSticker = link.classList.contains('sticker');
  const title = link.querySelector('h2')?.textContent.replace(/\s+/g, ' ') ?? link.getAttribute('aria-label');
  const description = detail?.description ?? link.querySelector('.copy p')?.textContent;
  const tags = detail?.tags ?? link.querySelector('small')?.textContent;
  const image = detail?.image ?? (link.querySelector('.tile-image img') ??
    link.parentElement.querySelector('.image-tile img'))?.getAttribute('src');

  const article = document.querySelector('#case-template').content.firstElementChild.cloneNode(true);
  const cover = article.querySelector('.case-cover');
  if (detail?.story) cover.classList.add('case-cover-featured');
  if (caseId === 'drinks') cover.classList.add('drinks-cover');
  if (caseId === 'studyspace') cover.classList.add('studyspace-cover');
  if (isSticker) cover.classList.add('sticker-cover');
  cover.querySelector('h1').textContent = title;
  cover.querySelector('p').textContent = description ?? '';
  cover.querySelector('small').textContent = tags ?? '';
  cover.querySelector('small').hidden = !tags;
  if (image) cover.querySelector('.tile-image img').src = image;
  else cover.querySelector('.tile-image').remove();
  article.querySelector('.case-task p').textContent = detail?.task ?? description ?? '';
  const solution = article.querySelector('.case-solution');
  if (detail?.solution) {
    solution.querySelector('p').textContent = detail.solution;
    solution.hidden = false;
  }
  if (detail?.story) {
    article.querySelector('.case-body').append(document.querySelector(detail.story).content.cloneNode(true));
  }

  projects.replaceChildren(article);
  projects.setAttribute('aria-label', title);
  document.title = title + ' — Вероника Саттарова';
  return cover.querySelector('h1');
}

function renderRoute(caseId) {
  const previousCase = activeCase;
  if (caseId === previousCase) return null;

  hideCursor();
  activeCase = caseId;
  document.body.classList.toggle('is-case', Boolean(caseId));
  if (caseId) return renderCase(caseId);

  projects.replaceChildren(...projectCards);
  projects.setAttribute('aria-label', projectLabel);
  document.title = portfolioTitle;
  return caseLinks.get(previousCase);
}

function focusRoute(target) {
  if (!target) return;
  if (target.matches('h1')) target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="?case="], a[data-projects-home]');
  if (!link || link.target || link.hasAttribute('download')) return;

  const url = new URL(link.href);
  const caseId = caseFor(url);
  const isHomeLink = link.hasAttribute('data-projects-home');
  if (!caseId && !isHomeLink) return;

  event.preventDefault();
  if (isHomeLink && link.matches('.back') && history.state?.portfolioFromProjects) {
    history.back();
    return;
  }
  if (caseId !== activeCase) {
    history.pushState({ portfolioFromProjects: Boolean(caseId && !activeCase) }, '', url);
    focusRoute(renderRoute(caseId));
  }
  window.scrollTo(0, 0);
});

window.addEventListener('popstate', () => {
  focusRoute(renderRoute(caseFor(new URL(location.href))));
});

renderRoute(caseFor(new URL(location.href)));
