const projects = document.querySelector('.projects');
const layout = document.querySelector('.layout');
const caseReturn = document.querySelector('.case-return');
const pointerHint = document.querySelector('.pointer-hint');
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

// Keep the full history when the desktop panel has room for two 48px gaps.
// Measure an invisible copy at the full panel width, so opening the popover
// or moving the visible content cannot change the breakpoint.
const profilePanel = document.querySelector('.profile-panel');
const profileHeader = profilePanel.querySelector('.profile-header');
const profileIntro = profilePanel.querySelector('.intro');
const experienceTrigger = profilePanel.querySelector('.experience-trigger');
const experiencePopover = profilePanel.querySelector('.experience-popover');
const experienceList = experiencePopover.querySelector('.experience');

if (typeof experiencePopover.showPopover === 'function') {
  const measurement = experienceList.cloneNode(true);
  measurement.classList.add('experience-measure');
  measurement.setAttribute('aria-hidden', 'true');
  measurement.inert = true;
  profilePanel.append(measurement);

  const blockSize = el => {
    const style = getComputedStyle(el);
    return el.getBoundingClientRect().height + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
  };

  const positionExperience = () => {
    if (!profilePanel.classList.contains('has-compact-experience')) return;
    const triggerRect = experienceTrigger.getBoundingClientRect();
    const panelRect = profilePanel.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(profilePanel).paddingLeft);
    const width = Math.min(panelRect.width - inset * 2, innerWidth - 24);
    const left = Math.max(12, Math.min(panelRect.left + (panelRect.width - width) / 2, innerWidth - width - 12));
    const topSpace = Math.max(0, triggerRect.top - 12);
    const bottomSpace = Math.max(0, innerHeight - triggerRect.bottom - 12);
    const above = topSpace >= Math.min(260, bottomSpace);
    const bottom = above ? innerHeight - triggerRect.top + 10 : 12;
    const height = above ? topSpace - 10 : bottomSpace - 10;
    experiencePopover.style.setProperty('--experience-popover-left', left + 'px');
    experiencePopover.style.setProperty('--experience-popover-width', width + 'px');
    experiencePopover.style.setProperty('--experience-popover-bottom', bottom + 'px');
    experiencePopover.style.setProperty('--experience-popover-height', Math.max(40, height) + 'px');
  };

  const syncExperience = () => {
    const style = getComputedStyle(profilePanel);
    const available = profilePanel.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const required = blockSize(profileHeader) + blockSize(profileIntro) + blockSize(measurement) + 96;
    const compact = !mobileLayout.matches && available < required;
    const current = profilePanel.classList.contains('has-compact-experience');
    if (compact !== current) {
      if (compact) {
        experiencePopover.setAttribute('popover', 'auto');
        profilePanel.classList.add('has-compact-experience');
      } else {
        const hadFocus = experienceTrigger === document.activeElement;
        if (experiencePopover.matches(':popover-open')) experiencePopover.hidePopover();
        experiencePopover.removeAttribute('popover');
        profilePanel.classList.remove('has-compact-experience');
        experienceTrigger.setAttribute('aria-expanded', 'false');
        if (hadFocus && !mobileLayout.matches) profileHeader.querySelector('a')?.focus({ preventScroll: true });
      }
    }
    if (compact) positionExperience();
  };

  let pendingExperienceFrame = 0;
  const scheduleExperience = () => {
    if (!pendingExperienceFrame) pendingExperienceFrame = requestAnimationFrame(() => {
      pendingExperienceFrame = 0;
      syncExperience();
    });
  };
  const observer = new ResizeObserver(scheduleExperience);
  [profilePanel, profileHeader, profileIntro, measurement].forEach(el => observer.observe(el));
  window.addEventListener('resize', scheduleExperience, { passive: true });
  profilePanel.addEventListener('scroll', positionExperience, { passive: true });
  mobileLayout.addEventListener('change', scheduleExperience);
  document.fonts.ready.then(scheduleExperience);
  experiencePopover.addEventListener('beforetoggle', event => {
    if (event.newState === 'open') positionExperience();
  });
  experiencePopover.addEventListener('toggle', event => {
    experienceTrigger.setAttribute('aria-expanded', String(event.newState === 'open'));
  });
  syncExperience();
}


function hidePointerHint() {
  pointerHint.hidden = true;
}

function showPointerHint(target, x, y) {
  if (!target || mobileLayout.matches) {
    hidePointerHint();
    return;
  }
  const label = target.dataset.pointer;
  if (pointerHint.textContent !== label) pointerHint.textContent = label;
  pointerHint.hidden = false;
  pointerHint.style.left = x + 'px';
  pointerHint.style.top = y + 'px';
  pointerHint.classList.toggle('flip', x + pointerHint.offsetWidth + 22 > document.documentElement.clientWidth);
}

document.addEventListener('pointermove', event => {
  const target = event.pointerType === 'mouse' ? event.target.closest('[data-pointer]') : null;
  showPointerHint(target, event.clientX, event.clientY);
});
document.addEventListener('pointerout', event => {
  if (!(event.relatedTarget instanceof Element) || !event.relatedTarget.closest('[data-pointer]')) hidePointerHint();
});
window.addEventListener('scroll', () => {
  if (pointerHint.hidden) return;
  const x = parseFloat(pointerHint.style.left);
  const y = parseFloat(pointerHint.style.top);
  showPointerHint(document.elementFromPoint(x, y)?.closest('[data-pointer]'), x, y);
}, { passive: true, capture: true });
window.addEventListener('blur', hidePointerHint);
window.addEventListener('pagehide', hidePointerHint);
mobileLayout.addEventListener('change', hidePointerHint);

const assets = 'assets/var5/';
const caseDetails = {
  drinks: { template: '#drinks-case' },
  studyspace: {
    image: assets + 'home-imgRectangle34624181.png',
    description: "Личный планер для курсов с разных источников. Показывает следующий урок и помогает продолжить с того места, где я остановилась.",
    task: "Мои курсы хранились на разных платформах и в облаке. Чтобы продолжить учёбу, приходилось искать ссылку и вспоминать, какой урок был последним. Я хотела собрать материалы и прогресс в одном месте.",
    solution: "Я спроектировала сценарии и три основных экрана: «Сегодня» с текущим уроком и очередью, библиотеку курсов и страницу курса с уроками и конспектами. Рабочую версию собрала с помощью GPT.",
    tags: "Личный проект · Продуктовый дизайн",
    story: '#studyspace-story',
  },
  'back-office': { template: '#office-case' },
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
  const detail = caseDetails[caseId];
  if (detail.template) {
    return document.querySelector(detail.template).content.firstElementChild.cloneNode(true);
  }

  const link = caseLinks.get(caseId);
  const title = caseTitle(caseId);
  const description = detail.description ?? link?.querySelector('.feed-info p')?.textContent;
  const tags = detail.tags ?? link?.querySelector('small')?.textContent.trim();
  const image = detail?.image ?? cardImage(link);

  const article = document.querySelector('#case-template').content.firstElementChild.cloneNode(true);
  const cover = article.querySelector('.case-cover');
  if (detail?.story) cover.classList.add('case-cover-featured');
  if (caseId === 'game') cover.classList.add('game-cover');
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

  hidePointerHint();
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
