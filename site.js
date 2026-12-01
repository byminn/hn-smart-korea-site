const find = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const asset = (file) => 'assets/' + file;
const phrases = all('[data-en]').map((element) => [element, element.innerHTML, element.dataset.en]);
const imageLabels = all('[data-alt-en]').map(image => [image, image.alt, image.dataset.altEn]);
const caseNames = ['Ilsan-ri, Yongin', 'Sinjeong-dong, Seoul', 'Gwancheong-ri, Ganghwa', 'Woljeon-dong, Gwangsan-gu', 'Pyeonghwa-dong, Jeonju', 'Pyeonghwa-dong, Jeonju (2)', 'Okam-ri, Hongseong'];
const eventNames = ['World City Tech Expo', 'Jeonnam–Gwangju Future Industry Expo', 'MEGA-US EXPO 2026', 'Urban Safety Technology Expo', 'FIX 2025', 'Gwangju–Jeonnam Export Festival', 'Korea Safety Industry Expo', 'Vietnam TechnoPark Trade Mission', 'Export Boom-Up Korea Week', 'RISCON Tokyo', 'Korea Public Procurement Expo', 'Export Boom-Up Korea Week', 'Gwangju Startup Product Exhibition'];
const eventDates = ['2026.10.14–16', '2026.09.02–05', '2026.08.27–29', '2026.10.14–16', '2025.10.22–25', '2025.09.16–17', '2025.09.17–19', '', '', '2025.10.01–03', '', '2024.10', ''];
const eventDetails = [
 ['도시 인프라의 안전을 위한 맨홀 추락방지 안전커버를 전시했습니다.', 'We exhibited our manhole fall-prevention cover for urban infrastructure.'],
 ['전시 부스에서 맨홀 안전커버의 구조와 현장 적용 사례를 소개했습니다.', 'Our booth featured the safety cover design and examples of field installations.'],
 ['맨홀 추락방지 안전커버를 해외 참관객에게 소개했습니다.', 'We introduced the manhole fall-prevention cover to international visitors.'],
 ['도시 안전 분야 전시에서 맨홀 추락방지 제품을 선보였습니다.', 'We presented our manhole fall-prevention product at the urban safety exhibition.'],
 ['기술 전시 현장에서 에이치엔스마트코리아의 안전커버를 소개했습니다.', 'We presented HN Smart Korea’s safety cover at the technology exhibition.'],
 ['광주·전남 기업이 참여한 수출 행사에서 안전커버를 소개했습니다.', 'We presented the safety cover at an export event for companies from Gwangju and Jeonnam.'],
 ['재난안전 산업 전시에서 맨홀 추락방지 기술을 소개했습니다.', 'We presented our manhole fall-prevention technology at the disaster safety exhibition.'],
 ['시장개척단 활동을 통해 베트남에 맨홀 안전커버를 소개했습니다.', 'We introduced the manhole safety cover through a trade mission to Vietnam.', '베트남', 'Vietnam'],
 ['수출 행사에서 해외 시장에 맨홀 안전커버를 소개했습니다.', 'We introduced the manhole safety cover to overseas markets at the export event.'],
 ['도쿄의 재난안전 전시회에서 맨홀 추락방지 안전커버를 선보였습니다.', 'We exhibited the manhole fall-prevention cover at the disaster safety trade show in Tokyo.', '일본 도쿄', 'Tokyo, Japan'],
 ['공공조달 전시에서 맨홀 안전커버와 현장 적용 사례를 소개했습니다.', 'We presented the safety cover and field installations at the public procurement expo.'],
 ['수출 붐업코리아 행사에서 맨홀 추락방지 안전커버를 소개했습니다.', 'We introduced the manhole fall-prevention cover at Export Boom-Up Korea Week.'],
 ['광주광역시 창업기업 우수제품 전시에서 맨홀 안전커버를 선보였습니다.', 'We showcased the manhole safety cover at the Gwangju startup product exhibition.'],
];
const installationRegions = [
 ['경기 용인', 'Yongin, Gyeonggi', [0], ['용인', 'Yongin', 49, 26]],
 ['서울 양천', 'Yangcheon, Seoul', [1], ['양천', 'Yangcheon', 29, 21]],
 ['인천 강화', 'Ganghwa, Incheon', [2], ['강화', 'Ganghwa', 13, 15]],
 ['광주 광산', 'Gwangsan, Gwangju', [3], ['광산', 'Gwangsan', 32, 62]],
 ['전북 전주', 'Jeonju, Jeonbuk', [4, 5], ['전주', 'Jeonju', 43, 51]],
 ['충남 홍성', 'Hongseong, Chungnam', [6], ['홍성', 'Hongseong', 25, 37]],
 ['설치 유형별 사진', 'Photos by installation type', []],
];
const installLabels = [
 ['블록형 맨홀 · 설치 전','Block-type manhole · Before'],
 ['블록형 맨홀 · 설치 후','Block-type manhole · After'],
 ['콘크리트 칼라맨홀 · 설치 전','Concrete collar manhole · Before'],
 ['콘크리트 칼라맨홀 · 설치 후','Concrete collar manhole · After'],
 ['횡단보도 · 설치 전','Crosswalk · Before'],
 ['횡단보도 · 설치 후','Crosswalk · After'],
 ['설치 전경','Installation overview'],
 ['도어 개폐','Door operation'],
 ['차도 설치 실증','Road installation demonstration'],
];
const certNames = ['Gwangju performance verification', 'ISO 45001 occupational health and safety', 'ISO 9001 quality management', 'K-Mark · HN-648-HD, HN-595-H', 'K-Mark · HN-684', 'Venture business confirmation', 'Women-owned business confirmation', 'Priority procurement recommendation', 'Patent · Manhole safety cover', 'Patent · Odor control', 'Innovative product designation'];
const milestones = [
 ['2026.10','영암군수 표창','Yeongam County commendation'],
 ['2026.09','뿌리산업 발전 유공 표창','Commendation for contributions to foundational industries'],
 ['2025.12','ISO 45001 취득','ISO 45001 obtained'],
 ['2025.06','혁신제품 지정 · 3자단가 계약 · 우수발명품 선정','Innovative product designation, procurement contract and invention recommendation'],
 ['2025.05','벤처기업 확인','Venture business confirmation'],
 ['2025.02','K-마크 성능 인증 (HN-648-HD, HN-595-H)','K-Mark certification (HN-648-HD, HN-595-H)'],
 ['2024.10','K-마크 성능 인증 (HN-684)','K-Mark certification (HN-684)'],
 ['2024.05','광주광역시 실증인증','Gwangju performance verification'],
 ['2024.04','악취저감 관련 특허 등록','Odor-control patent registered'],
 ['2024.02','여성기업 확인 · ISO 9001 취득','Women-owned business confirmation and ISO 9001'],
 ['2023.08','맨홀용 안전커버 특허 등록','Manhole safety cover patent registered'],
 ['2022.09','에이치엔스마트코리아 법인 설립','HN Smart Korea incorporated'],
];
const videoTitles = {
 overview: ['제품 소개 영상','Product overview'],
 rain: ['집중호우 현장 · 하남공단','Heavy rainfall · Hanam Industrial Complex'],
 load: ['차량 하중 테스트','Vehicle load test'],
};
const productLabels = [
 ['제품 닫힘과 열림','Safety cover closed and open'],
 ['안전커버 정면','Safety cover, overhead view'],
 ['도어 개방 모습','Cover with door open'],
 ['맨홀 설치 모습','Cover installed inside a manhole'],
 ['도어와 잠금장치','Cover and locking mechanism'],
 ['경첩 일체형 도어','Hinged safety cover'],
 ['안전커버 측면','Safety cover, angled view'],
];
const legacyPages = ['company', 'product', 'projects', 'credentials', 'news', 'contact'];
const oldSection = location.hash.slice(1);
if (find('#home') && legacyPages.includes(oldSection)) {
 location.replace(oldSection + '.html' + location.search);
}

const state = { language: 'ko', year: '2026', product: 5, installation: 0 };
const t = (ko, en) => state.language === 'en' ? en : ko;
const dialog = find('#viewer');
const viewerBody = find('#viewer-body');
const viewerControls = find('#viewer-controls');
let gallery;

function node(tag, label, className) {
 const element = document.createElement(tag);
 if (label) element.textContent = label;
 if (className) element.className = className;
 return element;
}

function picture(file, alt = '', lazy = false) {
 const element = node('img');
 element.src = asset(file);
 element.alt = alt;
 element.decoding = 'async';
 if (lazy) element.loading = 'lazy';
 return element;
}

function button(label, callback, className) {
 const element = node('button', label, className);
 element.type = 'button';
 element.addEventListener('click', callback);
 return element;
}

function showGallery(title, files, labels, index = 0) {
 gallery = { files, labels, index };
 find('#viewer-title').textContent = title;
 viewerControls.replaceChildren();
 if (files.length > 1) {
  const previous = button(t('이전','Previous'), () => moveGallery(-1), 'button border');
  const status = node('span');
  status.setAttribute('aria-live', 'polite');
  const next = button(t('다음','Next'), () => moveGallery(1), 'button border');
  viewerControls.append(previous, status, next);
 }
 moveGallery(0);
 dialog.showModal();
}

function moveGallery(step) {
 const { files, labels, index } = gallery;
 gallery.index = (index + step + files.length) % files.length;
 const label = labels?.[gallery.index] || find('#viewer-title').textContent;
 viewerBody.replaceChildren(picture(files[gallery.index], label));
 const status = viewerControls.querySelector('span');
 if (status) status.textContent = label + ' · ' + (gallery.index + 1) + ' / ' + files.length;
}

function showVideo(file) {
 gallery = null;
 find('#viewer-title').textContent = t(...videoTitles[file]);
 viewerControls.replaceChildren();
 const video = node('video');
 video.src = asset(file + '.mp4');
 video.poster = asset(file + '.jpg');
 video.controls = true;
 video.playsInline = true;
 viewerBody.replaceChildren(video);
 dialog.showModal();
 video.play().catch(() => {});
}

function renderProduct() {
 const labels = productLabels.map((label) => t(...label));
 const main = find('#product-image');
 main.replaceChildren(picture(assets.products[state.product], labels[state.product], true));
 main.setAttribute('aria-label', t('제품 사진 확대','Enlarge product photo'));
 main.onclick = () => showGallery(t('제품 사진','Product photos'), assets.products, labels, state.product);
 const thumbs = find('#thumbs');
 if (!thumbs.children.length) {
  assets.products.forEach((file, index) => {
   const item = button('', () => {
    state.product = index;
    renderProduct();
   });
   item.append(picture(file, '', true));
   thumbs.append(item);
  });
 }
 Array.from(thumbs.children).forEach((item, index) => {
  item.setAttribute('aria-label', labels[index]);
  item.setAttribute('aria-pressed', String(index === state.product));
 });
}

function card(title, subheading, file, onOpen, ...details) {
 const item = button('', onOpen, 'card');
 const caption = node('span');
 if (subheading) caption.append(node('small', subheading));
 caption.append(node('strong', title), ...details);
 item.append(picture(file, '', true), caption);
 return item;
}

function selectInstallationRegion() {
 state.installation = 0;
 renderCases();
}

function renderCases() {
 const slide = find('#installation-slide');
 if (!slide) return;
 const region = find('#installation-region');
 const markers = find('#installation-markers');
 if (!region.options.length) {
  installationRegions.forEach(([ko, en, , marker], index) => {
   region.add(new Option(t(ko, en), index));
   if (!marker) return;
   const [, , x, y] = marker;
   const pin = button('', () => {
    region.selectedIndex = index;
    selectInstallationRegion();
   }, 'installation-pin');
   pin.style.left = x + '%';
   pin.style.top = y + '%';
   pin.dataset.region = index;
   markers.append(pin);
  });
  region.addEventListener('change', selectInstallationRegion);
 }
 markers.setAttribute('aria-label', t('설치 지역 지도','Installation map'));
 installationRegions.forEach(([ko, en], index) => { region.options[index].textContent = t(ko, en); });
 for (const pin of markers.children) {
  const index = Number(pin.dataset.region);
  const [ko, en, , [shortKo, shortEn]] = installationRegions[index];
  pin.textContent = t(shortKo, shortEn);
  pin.setAttribute('aria-label', t(ko, en));
  pin.setAttribute('aria-pressed', String(index === region.selectedIndex));
 }
 const [regionKo, regionEn, caseIndexes] = installationRegions[region.selectedIndex];
 const labels = [t('현장 전경','Site overview'), t('설치 전','Before installation'), t('설치 후','After installation')];
 const photos = caseIndexes.length ? caseIndexes.flatMap(caseIndex => {
  const entry = assets.cases[caseIndex];
  const title = t(entry.name, caseNames[caseIndex]);
  return entry.images.map((file, photoIndex) => [file, title, labels[photoIndex]]);
 }) : installLabels.map((label, index) => [
  'install-detail-' + (index + 1) + '.webp', t(...label), t(regionKo, regionEn),
 ]);
 const summary = find('#installation-selection');
 if (summary) summary.textContent = t(regionKo, regionEn) + ' · ' + t(
  '사진 ' + photos.length + '장', photos.length + ' photos');
 const index = state.installation;
 const [file, title, label] = photos[index];
 slide.replaceChildren(card(title, label, file, () => showGallery(
  t(regionKo, regionEn), photos.map(([source]) => source),
  photos.map(([, name, detail]) => name + ' · ' + detail), index
 )));
 find('#installation-position').textContent = (index + 1) + ' / ' + photos.length;
 function move(direction) {
  state.installation = (index + direction + photos.length) % photos.length;
  renderCases();
 }
 find('#installation-prev').onclick = () => move(-1);
 find('#installation-next').onclick = () => move(1);
}

function renderEvents() {
 const years = [...new Set(assets.events.map((event) => event.year))];
 const filters = find('#filters');
 if (!filters.children.length) {
  ['all', ...years].forEach((year) => {
   const filter = button(year, () => {
    state.year = year;
    renderEvents();
   }, 'button border');
   filter.dataset.year = year;
   filters.append(filter);
  });
 }
 filters.firstElementChild.textContent = t('전체','All');
 [...filters.children].forEach((filter) => filter.setAttribute('aria-pressed', String(filter.dataset.year === state.year)));
 const cards = assets.events.flatMap((entry, index) => {
  if (state.year !== 'all' && entry.year !== state.year) return [];
  const title = t(entry.name, eventNames[index]);
  const [ko, en, placeKo, placeEn] = eventDetails[index];
  const details = [node('span', t(ko, en), 'event-description')];
  if (placeKo) details.push(node('span', t(placeKo, placeEn), 'event-location'));
  return [card(title, eventDates[index] || entry.year, entry.images[0],
   () => showGallery(title, entry.images), ...details)];
 });
 find('#events').replaceChildren(...cards);
}

function renderLanguage(language) {
 state.language = language;
 document.documentElement.lang = language;
 for (const [element, ko, en] of phrases) {
  if (language === 'en') element.textContent = en;
  else element.innerHTML = ko;
 }
 for (const [image, ko, en] of imageLabels) image.alt = t(ko, en);
 for (const button of all('[data-lang]')) button.setAttribute('aria-pressed', String(button.dataset.lang === language));
 for (const {toggle, label} of submenus) toggle.setAttribute('aria-label', t(label, toggle.dataset.labelEn));
 find('#close-viewer').setAttribute('aria-label', t('닫기','Close'));
 const hero = find('#hero-product');
 if (hero) hero.alt = t('노란색 맨홀 추락방지 안전커버','Yellow manhole fall-prevention cover');
 for (const grid of all('[data-certificate-group]')) {
  const cards = assets.certs.flatMap((cert, index) => {
   const group = cert.name.startsWith('특허증') ? 'patent' : 'status';
   if (group !== grid.dataset.certificateGroup) return [];
   const link = node('a');
   link.href = asset(cert.file);
   link.target = '_blank';
   link.rel = 'noopener';
   const image = node('img');
   image.src = asset('cert-previews/' + cert.file.replace(/\.pdf$/, '.jpg'));
   image.alt = '';
   image.loading = 'lazy';
   image.decoding = 'async';
   link.append(image, document.createTextNode(t(cert.name, certNames[index])));
   return [link];
  });
  grid.replaceChildren(...cards);
 }
 historyDescriptions.forEach((description, index) => {
  const [, ko, en] = milestones[index];
  description.textContent = t(ko, en);
 });
 if (find('#product-image')) renderProduct();
 if (find('#cases')) renderCases();
 if (find('#events')) renderEvents();
}

function revealOnScroll(container, items) {
 if (!('IntersectionObserver' in window)) return;
 let nextReveal = 0;
 const observer = new IntersectionObserver((entries) => {
  const now = performance.now();
  const visibleEntries = entries.filter((entry) => entry.isIntersecting)
   .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
  for (const {target} of visibleEntries) {
   const start = Math.max(now, nextReveal);
   target.style.setProperty('--reveal-delay', (start - now) + 'ms');
   target.classList.add('scroll-entered');
   nextReveal = start + 160;
   observer.unobserve(target);
  }
 }, {threshold: 0.25});
 container.classList.add('scroll-reveal');
 for (const item of items) {
  item.classList.add('scroll-reveal-item');
  observer.observe(item);
 }
}

const historyList = find('#history-list');
const historyDescriptions = [];
if (historyList) {
 for (const [date, ko] of milestones) {
  const item = node('div');
  const description = node('dd', ko);
  item.append(node('dt', date), description);
  historyList.append(item);
  historyDescriptions.push(description);
 }
 revealOnScroll(historyList, historyList.children);
}

const orgChart = find('.org-chart');
if (orgChart) revealOnScroll(orgChart, orgChart.querySelectorAll('strong, .org-teams > li'));

const submenus = all('.nav-dropdown').map((container) => {
 const toggle = container.querySelector('.submenu-toggle');
 const panel = document.getElementById(toggle.getAttribute('aria-controls'));
 return {container, toggle, panel, label: toggle.getAttribute('aria-label')};
});

function setSubmenu({toggle, panel}, open) {
 toggle.setAttribute('aria-expanded', String(open));
 panel.hidden = !open;
}

function setMenu(open) {
 find('#menu').setAttribute('aria-expanded', String(open));
 find('#nav').classList.toggle('open', open);
 if (!open) submenus.forEach((menu) => setSubmenu(menu, false));
}

all('[data-lang]').forEach((control) => control.addEventListener('click', () => {
 const language = control.dataset.lang;
 renderLanguage(language);
 try { localStorage.setItem('hn-language', language); } catch {}
}));
all('[data-video]').forEach((control) => control.addEventListener('click', () => showVideo(control.dataset.video)));
find('#menu').addEventListener('click', () => setMenu(find('#menu').getAttribute('aria-expanded') !== 'true'));
const desktopSubmenuHover = matchMedia('(min-width: 1021px)');
for (const menu of submenus) {
 const {container, toggle, panel} = menu;
 container.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse' && desktopSubmenuHover.matches) setSubmenu(menu, true);
 });
 container.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse' && desktopSubmenuHover.matches && !panel.contains(document.activeElement)) setSubmenu(menu, false);
 });
 toggle.addEventListener('click', () => setSubmenu(menu, panel.hidden));
 container.addEventListener('focusout', (event) => {
  if (!container.contains(event.relatedTarget)) setSubmenu(menu, false);
 });
 container.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || panel.hidden) return;
  event.preventDefault();
  toggle.focus();
  setSubmenu(menu, false);
 });
}
document.addEventListener('pointerdown', (event) => {
 for (const menu of submenus) {
  if (!menu.container.contains(event.target)) setSubmenu(menu, false);
 }
});
all('#nav a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
find('#close-viewer').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
 if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
 viewerBody.replaceChildren();
 gallery = null;
});
dialog.addEventListener('keydown', (event) => {
 if (!gallery || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
 event.preventDefault();
 moveGallery(event.key === 'ArrowLeft' ? -1 : 1);
});
let savedLanguage;
try { savedLanguage = localStorage.getItem('hn-language'); } catch {}
renderLanguage(savedLanguage === 'en' ? 'en' : 'ko');

const homeHeader = document.querySelector('.home-page .header');
if (homeHeader) {
 const lightSection = find('.proof');
 const updateHeaderTheme = () => {
  homeHeader.classList.toggle('header-light', lightSection.getBoundingClientRect().top <= homeHeader.offsetHeight);
 };
 new ResizeObserver(() => {
  document.body.style.setProperty('--home-header-height', homeHeader.offsetHeight + 'px');
  updateHeaderTheme();
 }).observe(homeHeader);
 window.addEventListener('scroll', updateHeaderTheme, { passive: true });
 window.addEventListener('pageshow', updateHeaderTheme);
 updateHeaderTheme();
}
