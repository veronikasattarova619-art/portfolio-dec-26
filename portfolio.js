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
    coverLabel: 'Квас',
    coverTitle: 'Drinks Collection',
    description: 'Упаковка и имиджевая кампания для HT Reviews. Четыре вкуса кваса стали рыцарями Великого турнира вкусов.',
    task: 'Разработать концепт мерча для HT Reviews — серию упаковок для четырёх вкусов кваса. Собрать их в одну коллекцию и придумать визуальную историю, которая продолжится за пределами банки.',
    solution: 'Я придумала Великий турнир вкусов. У каждого вкуса появились своё королевство и свой рыцарь. Один сюжет связал дизайн этикеток, образы персонажей и имиджевую съёмку.',
    story: '#drinks-story',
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

function openCase(caseId) {
  const link = Array.from(projects.querySelectorAll('a')).find(element => element.getAttribute('href') === '?case=' + caseId);
  if (!link) return;

  const detail = caseDetails[caseId];
  const isSticker = link.classList.contains('sticker');
  const title = link.querySelector('h2')?.textContent.replace(/\s+/g, ' ') ?? link.getAttribute('aria-label');
  const description = detail?.description ?? link.querySelector('.copy p')?.textContent;
  const tags = caseId === 'drinks' ? '2026 · Упаковка · ИИ-фотосессия' : link.querySelector('small')?.textContent;
  const image = detail?.image ?? (link.querySelector('.tile-image img') ??
    link.parentElement.querySelector('.image-tile img'))?.getAttribute('src');

  const article = document.querySelector('#case-template').content.firstElementChild.cloneNode(true);
  const cover = article.querySelector('.case-cover');
  if (detail?.story) cover.classList.add('case-cover-featured');
  if (caseId === 'drinks') cover.classList.add('drinks-cover');
  if (isSticker) cover.classList.add('sticker-cover');
  const heading = cover.querySelector('h1');
  heading.textContent = title;
  if (detail?.coverLabel && detail.coverTitle) {
    const label = document.createElement('span');
    label.className = 'case-cover-label';
    label.textContent = detail.coverLabel;
    heading.replaceChildren(label, ' ' + detail.coverTitle);
  }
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
  document.body.classList.add('is-case');
  document.title = title + ' — Вероника Саттарова';
  if (history.length > 1 && [new URL('./', location.href).href, new URL('index.html', location.href).href].includes(document.referrer)) {
    article.querySelector('.back').addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.back();
    });
  }
}

const caseId = new URLSearchParams(location.search).get('case');
if (caseId) openCase(caseId === 'site' ? 'tilda' : caseId);
