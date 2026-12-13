const projects = document.querySelector('.projects');
const layout = document.querySelector('.layout');
const caseReturn = document.querySelector('.case-return');
const cursor = document.querySelector('.cursor');
const cursorLabel = cursor.querySelector('span');
const mobileLayout = window.matchMedia('(max-width: 1279px)');

// Align the corner masks with the content edge, including with a classic scrollbar.
const scrollFrameObserver = new ResizeObserver(entries => {
  for (const { target } of entries) {
    const gutter = target.offsetWidth - target.clientWidth;
    target.parentElement.style.setProperty('--scrollbar-gutter-width', gutter + 'px');
  }
});
scrollFrameObserver.observe(layout);
scrollFrameObserver.observe(projects);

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
    tags: "2026 · Упаковка · ИИ-фотосъёмка",
    description: "Разработала этикетки для четырёх вкусов кваса HT Reviews. Король на банке объединил линейку, а рейтинг, из которого взяли вкусы, стал сюжетом моей фотосерии. В ней у каждого вкуса есть свой рыцарь и своё королевство.",
    task: "Владелец HT Reviews решил выпустить ароматизированный квас. Для линейки он выбрал четыре популярных вкуса из рейтинга кальянных табаков на своём сайте. Мне поручил разработать этикетки, показал референс по иллюстрации и предложил короля в роли маскота.",
    solution: "В брифе уже был король. Я предложила ещё два образа — богатыря со щитом и медведя с кубком, чтобы сравнить, как каждый персонаж работает на этикетке. Заказчик посмотрел варианты и решил оставить короля. Иллюстрации для этикеток и орнаменты я сгенерировала в Midjourney.\n\nНазвание вкуса сделала самым крупным текстом на банке, чтобы его можно было прочитать с первого взгляда. Для каждого вкуса подобрала свой оттенок и орнамент. Общая композиция и король в манере гравюры помогают узнать линейку, даже когда меняется цвет этикетки.",
    story: '#drinks-story',
  },
  studyspace: {
    image: assets + 'home-imgRectangle34624181.png',
    description: "Личный планер для курсов с разных источников. Показывает следующий урок и помогает продолжить с того места, где я остановилась.",
    task: "Мои курсы хранились на разных платформах и в облаке. Чтобы продолжить учёбу, приходилось искать ссылку и вспоминать, какой урок был последним. Я хотела собрать материалы и прогресс в одном месте.",
    solution: "Я спроектировала сценарии и три основных экрана: «Сегодня» с текущим уроком и очередью, библиотеку курсов и страницу курса с уроками и конспектами. Рабочую версию собрала с помощью GPT.",
    tags: "Личный проект · Продуктовый дизайн",
    story: '#studyspace-story',
  },
  'back-office': {
    image: assets + 'home-imgRectangle34624185.webp',
    description: "Переработала экраны настроек бэк-офиса YUMAPOS и собрала для команды библиотеку компонентов.",
    task: "Рестораны настраивают в бэк-офисе меню, ведут склад, работают с персоналом и финансами. В страницах настроек вроде карточки товара связанные поля терялись среди соседних параметров. В редизайне нужно было собрать такие страницы по понятному принципу и дать команде общие правила для повторяющихся элементов.",
    solution: "Я перерисовала экраны с уникальной структурой, а повторяющиеся поля, списки и состояния вынесла в компоненты. Для команды описала, как применять их на других экранах, и собрала цветовые правила для разных брендов.",
    tags: "2025 · Интерфейс · Дизайн-система",
    story: '#office-story',
  },
  game: {
    image: assets + 'home-imgRectangle34624174.png',
    description: "Работала над дизайном карточек для настольной игры Ленстройтреста. У каждой ценности в колоде есть свой цвет и здание Петербурга.",
    task: "Ленстройтрест хотел знакомить сотрудников с ценностями компании через игру. Участники идут по карте Петербурга и обсуждают, как поступить в ситуациях из рабочей практики. Когда я подключилась как дизайнер TSQ Consulting, концепция игры и задания уже были. Нам нужно было превратить их в комплект, которым удобно пользоваться за столом.",
    solution: "Команда превратила поле в карту Петербурга. В оформлении карточек я продолжила эту идею: у каждой категории появилось своё городское здание в духе архитектурного чертежа. Также помогала готовить игровые материалы к печати.",
    tags: "2024 · Графический дизайн · Полиграфия",
    story: '#game-story',
  },
  smile: {
    image: assets + 'home-imgRectangle34624183.png',
    description: "Лендинг для команды «СМАИЛ», которая помогает бизнесу привлекать клиентов через рекламу и продвижение на картах.",
    task: "Команда внутри компании специализировалась на продвижении одного типа бизнеса. Чтобы работать с внешними заказчиками под своим именем, ей понадобились отдельный бренд «СМАИЛ» и лендинг. Посетитель должен был понять, с какими задачами к команде можно обратиться и где записаться на консультацию.",
    solution: "Маркетолог придумала название и концепцию улыбки, подготовила тексты и список услуг. Я спроектировала страницу, разработала её визуальный стиль, сгенерировала изображения и собрала адаптивный лендинг на Tilda.",
    tags: "2026 · Веб-дизайн · Tilda",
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
    description: "Обновила сайт YUMAPOS на Tilda. На главной показала, как продукты связаны в одном заведении, а на странице кухни — как повар работает с заказами.",
    task: "YUMAPOS объединяет инструменты для общепита: от кассы, склада и отчётов до приложений для персонала, доставки и онлайн-заказов. На сайте нужно было показать, как продукты работают вместе в одном заведении, и оставить короткий путь к отдельному инструменту. Страницу приложения для кухни предстояло обновить по той же логике — показать продукт в работе.",
    solution: "Я спроектировала и собрала на Tilda новую главную и страницу приложения для кухни. Переработала меню сайта и обновляла макеты продуктов на других страницах по мере изменений.",
    tags: "2026 · Веб-дизайн · Tilda",
    image: assets + 'tilda-cover.webp',
    story: '#tilda-story',
  },
  eco: {
    image: assets + 'home-imgRectangle34624180.png',
    description: "Конкурсный лендинг для соков Eco Fruits, в котором бренд выглядит как небольшое семейное дело.",
    task: "Для конкурса @dsgn_wow нужно было собрать лендинг Eco Fruits из четырёх блоков в одном макете 1200 × 2400 px. Текст дали организаторы. Я отвечала за визуальную концепцию, палитру и изображения.",
    tags: "2025 · Веб-дизайн · Конкурс",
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
  const content = article.querySelector('.case-content');
  content.querySelector('.case-task p').textContent = detail.task ?? description ?? '';
  const solution = article.querySelector('.case-solution');
  if (detail?.solution) {
    for (const text of detail.solution.split('\n\n')) {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      solution.append(paragraph);
    }
    solution.hidden = false;
  }
  if (detail?.story) {
    content.append(document.querySelector(detail.story).content.cloneNode(true));
  }

  return article;
}

function renderRoute(route) {
  const previous = activeRoute;
  if (route === previous) return null;

  hideCursor();
  activeRoute = route;
  document.body.classList.toggle('is-subpage', Boolean(route));
  const section = sections.get(route);
  const isCase = Boolean(route && !section);
  document.body.classList.toggle('is-case', isCase);
  caseReturn.hidden = !isCase;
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

function scrollContainer() {
  return mobileLayout.matches && caseReturn.hidden ? layout : projects;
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
    const scroll = scrollContainer().scrollTop;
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
  scrollContainer().scrollTop = 0;
});

window.addEventListener('popstate', event => {
  scrollPositions.set(activeEntry, scrollContainer().scrollTop);
  activeEntry = event.state?.portfolioEntry;
  if (!activeEntry) {
    activeEntry = crypto.randomUUID();
    history.replaceState({ ...event.state, portfolioEntry: activeEntry }, '');
  }
  const route = routeFor(new URL(location.href));
  const focusTarget = renderRoute(route);
  const projectCard = !route && caseLinks.get(event.state?.portfolioProjectCard);
  focusRoute(projectCard || focusTarget);
  scrollContainer().scrollTop = scrollPositions.get(activeEntry) ?? event.state?.portfolioScroll ?? 0;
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
