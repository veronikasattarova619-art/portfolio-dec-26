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
}, { passive: true, capture: true });
window.addEventListener('blur', hideCursor);
window.addEventListener('pagehide', hideCursor);
mobileLayout.addEventListener('change', hideCursor);

const assets = 'assets/var5/';
const caseDetails = {
  drinks: {
    image: assets + 'kvass-cover-journey.webp',
    related: ['eco', 'studyspace'],
    tags: '2026 · Упаковка · ИИ-фотосессия',
    description: 'Упаковка и имиджевая кампания для HT Reviews. Четыре вкуса кваса стали рыцарями Великого турнира вкусов.',
    task: 'Разработать концепт мерча для HT Reviews — серию упаковок для четырёх вкусов кваса. Собрать их в одну коллекцию и придумать визуальную историю, которая продолжится за пределами банки.',
    solution: 'Я придумала Великий турнир вкусов. У каждого вкуса появились своё королевство и свой рыцарь. Один сюжет связал дизайн этикеток, образы персонажей и имиджевую съёмку.',
    story: '#drinks-story',
  },
  studyspace: {
    image: assets + 'home-imgRectangle34624181.png',
    description: 'Персональный планер, который собирает курсы в одну очередь и сразу показывает следующий урок.',
    task: 'Мои учебные материалы хранились на разных платформах и в облаке. Нужен был личный планер, в котором легко собрать курсы, видеть прогресс и возвращаться к учёбе с того места, где остановилась.',
    solution: 'Я спроектировала экран «Сегодня», библиотеку и страницу курса. В центре сценария — следующий урок с быстрым доступом к видео и конспекту. Добавила фильтры по направлениям, прогресс и пакетный импорт уроков.',
    tags: 'Личный проект · Продуктовый дизайн',
    story: '#studyspace-story',
  },
  'back-office': {
    image: assets + 'home-imgRectangle34624185.webp',
    description: 'Обновила бэк-офис YUMAPOS и собрала дизайн-систему для его интерфейсов.',
    task: 'Обновить визуальный язык большого продукта для управления рестораном и сделать так, чтобы команда могла последовательно применять его на разных страницах и в новых сценариях.',
    solution: 'Я переработала ключевые экраны, создала компоненты и их состояния, спроектировала семантическую палитру и описала правила использования в гайдах.',
    story: '#office-story',
  },
  game: {
    image: assets + 'home-imgRectangle34624174.png',
    description: 'Визуальная концепция карточек и подготовка материалов к печати для настольной игры о ценностях Ленстройтреста.',
    task: 'В команде TSQ Consulting нужно было оформить корпоративную настольную игру по фирменному стилю Ленстройтреста и подготовить комплект к производству.',
    solution: 'Я участвовала в разработке концепции карт и подготовке материалов к печати. Команда связала ценности компании с архитектурой Петербурга: от настоящих зданий на карточках до городского маршрута на игровом поле.',
    story: '#game-story',
  },
  smile: {
    image: assets + 'home-imgRectangle34624183.png',
    description: 'Сделала самостоятельный сайт digital-агентства для HoReCa и ритейла.',
    task: 'Дать рекламному отделу собственный сайт для привлечения клиентов за пределами компании. Посетитель должен быстро понять, какие задачи решает агентство и как обратиться за консультацией.',
    solution: 'На основе концепции маркетолога я разработала визуальный стиль, сгруппировала услуги по задачам клиента, сгенерировала изображения и собрала адаптивный лендинг в Tilda.',
    story: '#smile-story',
  },
  brand: {
    related: ['tilda', 'back-office'],
    title: 'YUMAPOS — фирменный стиль и брендбук',
    description: 'Обновила визуальный стиль YUMAPOS и собрала правила его применения в брендбук.',
    task: 'Собрать единые визуальные правила для команды, которая выпускает сайт, презентации и маркетинговые материалы для ресторанного бизнеса.',
    solution: 'Я систематизировала логотип, палитру и типографику, закрепила модульный паттерн и описала фотостиль. В брендбук вошли примеры композиций, правила генерации фотографий и два уровня детализации иллюстраций.',
    tags: '2026 · Айдентика · Брендбук',
    image: assets + 'brand-cover.webp',
    story: '#brand-story',
  },
  tilda: {
    related: ['back-office', 'brand'],
    title: 'YUMAPOS — обновление сайта на Tilda',
    description: 'Обновила главную, продуктовую страницу для кухни и общий хэдер YUMAPOS.',
    task: 'Показать, как продукты YUMAPOS связаны между собой, и сократить путь посетителя к нужному инструменту, его описанию или заявке.',
    solution: 'Я спроектировала и собрала на Tilda главную и страницу приложения для кухни. Переработала общий хэдер: сгруппировала продукты и решения по разным входам и сохранила быстрый доступ к контактам и расчёту стоимости.',
    tags: '2026 · Веб-дизайн · Tilda',
    image: assets + 'tilda-cover.webp',
    story: '#tilda-story',
  },
  eco: {
    image: assets + 'home-imgRectangle34624180.png',
    description: 'Конкурсный концепт лендинга для бренда натуральных соков.',
    task: 'Предложить визуальную концепцию лендинга Eco Fruits, бренда натуральных соков.',
    solution: 'Я сделала упаковку и фруктовые акценты центром визуальной подачи, чтобы характер продукта считывался с первого экрана.',
    story: '#eco-story',
  },
};

const projectCards = Array.from(projects.childNodes);
const feedVideo = projects.querySelector('.feed-video');
const projectLabel = projects.getAttribute('aria-label');
const portfolioTitle = document.title;
const caseLinks = new Map(Array.from(projects.querySelectorAll('a[href^="?case="]:not([aria-hidden="true"])'), link => [
  new URL(link.href).searchParams.get('case'), link,
]));
const caseOrder = [...caseLinks.keys()];
const sections = new Map([
  ['process', document.querySelector('#process-page')],
  ['pricing', document.querySelector('#pricing-page')],
]);
const sectionLinks = document.querySelectorAll('[data-section]');
let activeRoute = null;
const scrollPositions = new Map();
let activeEntry = history.state?.portfolioEntry ?? crypto.randomUUID();
history.replaceState({ ...history.state, portfolioEntry: activeEntry }, '');
history.scrollRestoration = 'manual';

function routeFor(url) {
  const page = url.searchParams.get('page');
  if (sections.has(page)) return page;
  const id = url.searchParams.get('case');
  const caseId = id === 'site' ? 'tilda' : id;
  return Object.hasOwn(caseDetails, caseId) ? caseId : null;
}

function caseTitle(caseId) {
  const link = caseLinks.get(caseId);
  return caseDetails[caseId].title ?? link.querySelector('h2').textContent;
}

function cardImage(link) {
  return link?.querySelector('.feed-photo, .feed-backdrop')?.getAttribute('src') ??
    link?.querySelector('video')?.getAttribute('poster');
}

function renderCase(caseId) {
  const link = caseLinks.get(caseId);
  const detail = caseDetails[caseId];
  const title = caseTitle(caseId);
  const description = detail.description ?? link?.querySelector('.feed-info p')?.textContent;
  const tags = detail.tags ?? link?.querySelector('small')?.textContent.trim();
  const image = detail?.image ?? cardImage(link);

  const article = document.querySelector('#case-template').content.firstElementChild.cloneNode(true);
  const cover = article.querySelector('.case-cover');
  if (detail?.story) cover.classList.add('case-cover-featured');
  if (caseId === 'drinks') cover.classList.add('drinks-cover');
  cover.querySelector('h1').textContent = title;
  cover.querySelector('p').textContent = description ?? '';
  cover.querySelector('p').hidden = !description;
  cover.querySelector('small').textContent = tags ?? '';
  cover.querySelector('small').hidden = !tags;
  if (image) cover.querySelector('.tile-image img').src = image;
  else cover.querySelector('.tile-image').remove();
  const body = article.querySelector('.case-body');
  body.querySelector('.case-task p').textContent = detail.task ?? description ?? '';
  const solution = article.querySelector('.case-solution');
  if (detail?.solution) {
    solution.querySelector('p').textContent = detail.solution;
    solution.hidden = false;
  }
  if (detail?.story) {
    body.append(document.querySelector(detail.story).content.cloneNode(true));
  }

  const index = caseOrder.indexOf(caseId);
  const neighbors = detail?.related ?? [
    caseOrder[(index + caseOrder.length - 1) % caseOrder.length],
    caseOrder[(index + 1) % caseOrder.length],
  ];
  article.querySelectorAll('.case-related a').forEach((related, i) => {
    const neighbor = neighbors[i];
    related.href = '?case=' + neighbor;
    const card = caseLinks.get(neighbor);
    const photo = cardImage(card) ?? caseDetails[neighbor]?.image;
    const imageSlot = related.querySelector('.tile-image img');
    if (photo) imageSlot.src = photo;
    else imageSlot.parentElement.remove();
    related.querySelector('h2').textContent = caseTitle(neighbor);
    const tags = related.querySelector('small');
    tags.textContent = card?.querySelector('small')?.textContent.trim() ?? caseDetails[neighbor]?.tags ?? '';
    tags.hidden = !tags.textContent;
  });
  return article;
}

function renderRoute(route) {
  const previous = activeRoute;
  if (route === previous) return null;

  hideCursor();
  activeRoute = route;
  document.body.classList.toggle('is-subpage', Boolean(route));
  const section = sections.get(route);
  const activeSection = section ? route : 'projects';
  for (const link of sectionLinks) {
    if (link.dataset.section === activeSection) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  if (route) {
    const content = section ? section.content.firstElementChild.cloneNode(true) : renderCase(route);
    const heading = content.querySelector('h1');
    projects.querySelector('.feed-video')?.pause();
    projects.replaceChildren(content);
    projects.setAttribute('aria-label', heading.textContent);
    document.title = heading.textContent + ' — Вероника Саттарова';
    return heading;
  }

  projects.replaceChildren(...projectCards);
  projects.setAttribute('aria-label', projectLabel);
  document.title = portfolioTitle;
  return caseLinks.get(previous);
}

function focusRoute(target) {
  if (!target) return;
  if (target.matches('h1')) target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

function currentScroll() {
  return mobileLayout.matches ? window.scrollY : projects.scrollTop;
}

function scrollToPosition(top) {
  if (mobileLayout.matches) window.scrollTo(0, top);
  else projects.scrollTop = top;
}

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="?case="], a[href^="?page="], a[data-projects-home]');
  if (!link || link.target || link.hasAttribute('download')) return;

  const url = new URL(link.href);
  const route = routeFor(url);
  const isHomeLink = link.hasAttribute('data-projects-home');
  if (!route && !isHomeLink) return;

  event.preventDefault();
  const projectDistance = history.state?.portfolioProjectDistance;
  if (isHomeLink && projectDistance && link.matches('.back, .mobile-nav a')) {
    history.go(-projectDistance);
    return;
  }
  if (route !== activeRoute) {
    const scroll = currentScroll();
    const opensCase = Object.hasOwn(caseDetails, route);
    const opensFromProjects = opensCase && !activeRoute;
    scrollPositions.set(activeEntry, scroll);
    history.replaceState({
      ...history.state,
      portfolioScroll: scroll,
      portfolioProjectCard: opensFromProjects ? route : null,
    }, '');
    activeEntry = crypto.randomUUID();
    history.pushState({
      portfolioEntry: activeEntry,
      portfolioProjectDistance: opensFromProjects ? 1 : opensCase && projectDistance ? projectDistance + 1 : null,
    }, '', url);
    focusRoute(renderRoute(route));
  }
  scrollToPosition(0);
});

window.addEventListener('popstate', event => {
  scrollPositions.set(activeEntry, currentScroll());
  activeEntry = event.state?.portfolioEntry;
  if (!activeEntry) {
    activeEntry = crypto.randomUUID();
    history.replaceState({ ...event.state, portfolioEntry: activeEntry }, '');
  }
  const route = routeFor(new URL(location.href));
  const focusTarget = renderRoute(route);
  const projectCard = !route && caseLinks.get(event.state?.portfolioProjectCard);
  focusRoute(projectCard || focusTarget);
  scrollToPosition(scrollPositions.get(activeEntry) ?? event.state?.portfolioScroll ?? 0);
});

renderRoute(routeFor(new URL(location.href)));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let videoInView = false;

function syncFeedVideo() {
  if (videoInView && feedVideo.isConnected && !document.hidden && !reducedMotion.matches) {
    feedVideo.play().catch(() => {});
  } else {
    feedVideo.pause();
  }
}

new IntersectionObserver(([entry]) => {
  videoInView = entry.intersectionRatio >= 0.2;
  syncFeedVideo();
}, { threshold: 0.2 }).observe(feedVideo);
document.addEventListener('visibilitychange', syncFeedVideo);
reducedMotion.addEventListener('change', syncFeedVideo);
