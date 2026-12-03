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
  'back-office': {
    description: 'Обновила бэк-офис YUMAPOS и собрала дизайн-систему для его интерфейсов.',
    task: 'Обновить визуальный язык большого продукта для управления рестораном и сделать так, чтобы команда могла последовательно применять его на разных страницах и в новых сценариях.',
    solution: 'Я переработала ключевые экраны, создала компоненты и их состояния, спроектировала семантическую палитру и описала правила использования в гайдах.',
    story: '#office-story',
  },
  game: {
    description: 'Визуальная концепция карточек и подготовка материалов к печати для настольной игры о ценностях Ленстройтреста.',
    task: 'В команде TSQ Consulting нужно было оформить корпоративную настольную игру по фирменному стилю Ленстройтреста и подготовить комплект к производству.',
    solution: 'Я участвовала в разработке концепции карт и подготовке материалов к печати. Команда связала ценности компании с архитектурой Петербурга: от настоящих зданий на карточках до городского маршрута на игровом поле.',
    story: '#game-story',
  },
  smile: {
    description: 'Сделала самостоятельный сайт digital-агентства для HoReCa и ритейла.',
    task: 'Дать рекламному отделу собственный сайт для привлечения клиентов за пределами компании. Посетитель должен быстро понять, какие задачи решает агентство и как обратиться за консультацией.',
    solution: 'На основе концепции маркетолога я разработала визуальный стиль, сгруппировала услуги по задачам клиента, сгенерировала изображения и собрала адаптивный лендинг в Tilda.',
    story: '#smile-story',
  },
  brand: {
    title: 'YUMAPOS — фирменный стиль и брендбук',
    description: 'Обновила визуальный стиль YUMAPOS и собрала правила его применения в брендбук.',
    task: 'Собрать единые визуальные правила для команды, которая выпускает сайт, презентации и маркетинговые материалы для ресторанного бизнеса.',
    solution: 'Я систематизировала логотип, палитру и типографику, закрепила модульный паттерн и описала фотостиль. В брендбук вошли примеры композиций, правила генерации фотографий и два уровня детализации иллюстраций.',
    tags: '2026 · Айдентика · Брендбук',
    image: assets + 'brand-cover.webp',
    story: '#brand-story',
  },
  tilda: {
    title: 'YUMAPOS — обновление сайта на Tilda',
    description: 'Обновила главную, продуктовую страницу для кухни и общий хэдер YUMAPOS.',
    task: 'Показать, как продукты YUMAPOS связаны между собой, и сократить путь посетителя к нужному инструменту, его описанию или заявке.',
    solution: 'Я спроектировала и собрала на Tilda главную и страницу приложения для кухни. Переработала общий хэдер: сгруппировала продукты и решения по разным входам и сохранила быстрый доступ к контактам и расчёту стоимости.',
    tags: '2026 · Веб-дизайн · Tilda',
    image: assets + 'tilda-cover.webp',
    story: '#tilda-story',
  },
  eco: {
    description: 'Конкурсный концепт лендинга для бренда натуральных соков.',
    task: 'Предложить визуальную концепцию лендинга Eco Fruits, бренда натуральных соков.',
    solution: 'Я сделала упаковку и фруктовые акценты центром визуальной подачи, чтобы характер продукта считывался с первого экрана.',
    story: '#eco-story',
  },
};

const projectCards = Array.from(projects.childNodes);
const projectLabel = projects.getAttribute('aria-label');
const portfolioTitle = document.title;
const caseLinks = new Map(Array.from(projects.querySelectorAll('a[href^="?case="]:not([aria-hidden="true"])'), link => [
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
  const title = detail?.title ?? link.querySelector('h2')?.textContent.replace(/\s+/g, ' ') ?? link.getAttribute('aria-label');
  const description = detail?.description ?? link.querySelector('.copy p')?.textContent;
  const tags = detail?.tags ?? link.querySelector('small')?.textContent.trim();
  const image = detail?.image ?? (link.querySelector('.tile-image img') ??
    link.parentElement.querySelector('.image-tile img'))?.getAttribute('src');

  const article = document.querySelector('#case-template').content.firstElementChild.cloneNode(true);
  const cover = article.querySelector('.case-cover');
  if (detail?.story) cover.classList.add('case-cover-featured');
  if (caseId === 'drinks') cover.classList.add('drinks-cover');
  if (!detail?.story && link.classList.contains('sticker')) cover.classList.add('sticker-cover');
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
