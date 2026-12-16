// render 함수는 state를 읽어 화면에 옮기기만 한다. state를 바꾸는 일은 하지 않는다.

const siteHeader = document.querySelector('#site-header');
const navMenu = document.querySelector('#nav-menu');
const menuButton = document.querySelector('#menu-button');
const themeButton = document.querySelector('#theme-button');
const scrollTopButton = document.querySelector('#scroll-top-button');
const filterArea = document.querySelector('#language-filters');
const projectArea = document.querySelector('#project-area');
const moreButton = document.querySelector('#more-button');
const submitButton = document.querySelector('#submit-button');
const formStatus = document.querySelector('#form-status');
const tools = document.querySelector('#tools');
const toolsButton = document.querySelector('#tools-button');
const latestChange = document.querySelector('#latest-change');
const logList = document.querySelector('#state-logs');
const commandResult = document.querySelector('#command-result');

// API에서 온 글자에 <script> 같은 태그가 섞여 있어도 글자로만 보이게 바꾼다.
// &를 맨 먼저 바꿔야 뒤에서 만든 &lt;의 &가 또 바뀌지 않는다.
const escapeHtml = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

/* ---------- 스크롤 등장 애니메이션 ---------- */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('is-visible');
      revealObserver.unobserve(target); // 한 번 나타난 요소는 더 지켜볼 필요가 없다
    });
  },
  { threshold: REVEAL_THRESHOLD },
);

// 숨기는 클래스를 HTML이 아니라 여기서 붙인다.
// JavaScript가 꺼져 있거나 에러가 나도 내용이 보여야 하기 때문이다.
const observeReveal = (elements) => {
  elements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
};

/* ---------- 테마, 헤더, 메뉴 ---------- */

const renderTheme = () => {
  document.documentElement.dataset.theme = state.theme;
  // 해와 달 아이콘은 CSS가 바꾼다. 스크린 리더가 읽을 이름만 여기서 바꾼다.
  themeButton.setAttribute('aria-label', state.theme === 'dark' ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
};

const renderHeader = () => {
  siteHeader.classList.toggle('is-solid', state.isHeaderSolid);
};

const renderScrollTopButton = () => {
  scrollTopButton.classList.toggle('is-visible', state.isScrollTopVisible);
};

const renderMenu = () => {
  // 두 번째 값으로 state를 넘겨, 화면이 항상 state와 같아지게 한다.
  navMenu.classList.toggle('active', state.isMenuOpen);
  menuButton.classList.toggle('active', state.isMenuOpen);
  menuButton.setAttribute('aria-expanded', state.isMenuOpen);
  menuButton.setAttribute('aria-label', state.isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
};

const renderScene = () => {
  hero.dataset.scene = state.scene;
  renderJellyfishTarget(); // 장면마다 수평선이 달라 비친 모습도 다시 그려야 한다
};

/* ---------- 프로젝트 ---------- */

const createProjectCard = ({ name, description, language, stars, repoUrl, siteUrl }) => {
  const isFeatured = name === FEATURED_PROJECT.name;
  const siteLink = siteUrl
    ? `<a class="card__link" href="${escapeHtml(siteUrl)}" target="_blank" rel="noopener" aria-label="${escapeHtml(name)} 사이트 열기">사이트 열기<svg class="icon" aria-hidden="true"><use href="#icon-external"></use></svg></a>`
    : '';

  // codyssey_second_mission처럼 긴 이름은 _ 뒤에서 줄이 바뀌게 한다. <wbr>은 "여기서 끊어도 된다"는 뜻이다.
  const breakableName = escapeHtml(name).replaceAll('_', '_<wbr>');

  return `
    <article class="card ${isFeatured ? 'card--featured' : ''}">
      <i class="card__icon fa-brands fa-github" aria-hidden="true"></i>
      <div class="card__body">
        <h3 class="card__name">${breakableName}</h3>
        <p class="card__description">${escapeHtml(description)}</p>
        <p class="card__meta"><span>${escapeHtml(language)}</span><span>스타 ${escapeHtml(stars)}</span></p>
      </div>
      <p class="card__links">
        <a class="card__link" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener" aria-label="${escapeHtml(name)} GitHub에서 보기">GitHub에서 보기<svg class="icon" aria-hidden="true"><use href="#icon-external"></use></svg></a>
        ${siteLink}
      </p>
    </article>
  `;
};

const createErrorMarkup = (hint) => `
  <div class="notice">
    <p class="notice__title">프로젝트를 불러올 수 없습니다</p>
    <p>${hint}</p>
    <button class="button" id="retry-button" type="button">다시 시도</button>
  </div>
`;

const EMPTY_MARKUP = `
  <div class="notice">
    <p class="notice__title">표시할 프로젝트가 없습니다</p>
    <p><a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener">GitHub에서 직접 보기</a></p>
  </div>
`;

// [더 보기]를 누르기 전에는 대표 프로젝트만, 누른 뒤에는 전부 고를 수 있다.
const getListedProjects = () => {
  const featuredProjects = state.projects.filter(({ name }) => name === FEATURED_PROJECT.name);
  // 대표 저장소의 이름을 바꿔 찾을 수 없게 되면, 빈 화면 대신 전부 보여준다.
  const shouldShowAll = state.isShowingAll || featuredProjects.length === 0;
  return shouldShowAll ? state.projects : featuredProjects;
};

const renderProjectCards = () => {
  const { selectedLanguage } = state;
  const visibleProjects = getListedProjects().filter(
    ({ language }) => selectedLanguage === '전체' || language === selectedLanguage,
  );

  if (visibleProjects.length === 0) {
    projectArea.innerHTML = EMPTY_MARKUP;
    return;
  }

  projectArea.innerHTML = `<div class="cards">${visibleProjects.map(createProjectCard).join('')}</div>`;

  // 카드는 API 응답이 온 뒤에 생기므로, 만들어진 직후에 따로 관찰을 시작해야 한다.
  observeReveal(projectArea.querySelectorAll('.card'));
};

const renderMoreButton = () => {
  const { projects, projectStatus, isShowingAll } = state;
  const hasFeatured = projects.some(({ name }) => name === FEATURED_PROJECT.name);
  moreButton.classList.toggle('is-visible', projectStatus === 'success' && hasFeatured && projects.length > 1);
  moreButton.textContent = isShowingAll ? '대표 프로젝트만 보기' : `다른 저장소 ${projects.length - 1}개 더 보기`;
  moreButton.setAttribute('aria-expanded', isShowingAll);
};

const renderProjects = () => {
  // 필터 버튼은 고를 카드가 있을 때만 의미가 있다.
  filterArea.classList.toggle('is-visible', state.projectStatus === 'success');
  renderMoreButton();

  if (state.projectStatus === 'loading') {
    projectArea.innerHTML = '<div class="notice"><span class="spinner" aria-hidden="true"></span><p>로딩 중...</p></div>';
  } else if (state.projectStatus === 'error') {
    projectArea.innerHTML = createErrorMarkup('인터넷 연결을 확인한 뒤 다시 시도해 주세요.');
  } else if (state.projectStatus === 'rateLimit') {
    projectArea.innerHTML = createErrorMarkup('GitHub에 요청할 수 있는 횟수를 모두 썼어요. 최대 1시간 뒤에 다시 시도해 주세요.');
  } else if (state.projectStatus === 'empty') {
    projectArea.innerHTML = EMPTY_MARKUP;
  } else if (state.projectStatus === 'success') {
    renderProjectCards();
  }
};

const renderSelectedLanguage = () => {
  // 버튼을 새로 만들지 않고 표시만 바꾼다. 새로 만들면 키보드 포커스가 사라진다.
  filterArea.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.language === state.selectedLanguage);
  });
};

const renderLanguageFilters = () => {
  // Set은 중복을 없애 준다. ['HTML', 'HTML', 'Python'] → HTML, Python
  const languages = ['전체', ...new Set(getListedProjects().map(({ language }) => language))];
  filterArea.innerHTML = languages
    .map((language) => `<button class="filter" type="button" data-language="${escapeHtml(language)}">${escapeHtml(language)}</button>`)
    .join('');
  renderSelectedLanguage();
};

/* ---------- 문의 폼 ---------- */

const renderFieldError = (fieldName) => {
  const message = state[`${fieldName}Error`];
  const input = document.querySelector(`#${fieldName}`);
  document.querySelector(`#${fieldName}-error`).textContent = message;
  input.setAttribute('aria-invalid', message !== '');
};

const SUBMIT_MESSAGES = {
  idle: FORMSPREE_URL ? '' : '데모 · 실제 전송 없음',
  sending: '보내는 중...',
  success: '메시지를 보냈어요. 읽고 답장할게요!',
  demo: '입력 확인 성공! 데모 폼이라 메시지가 실제로 전송되지는 않았어요.',
  error: '메시지를 보내지 못했어요. 잠시 뒤 보내기를 다시 눌러 주세요.',
};

const renderSubmitStatus = () => {
  const { submitStatus } = state;
  formStatus.textContent = SUBMIT_MESSAGES[submitStatus];
  formStatus.dataset.status = submitStatus;
  submitButton.disabled = submitStatus === 'sending'; // 두 번 눌러 중복 전송되는 것을 막는다
};

/* ---------- 상태 관찰, 명령어 창 ---------- */

const renderTools = () => {
  tools.classList.toggle('is-open', state.isToolsOpen);
  toolsButton.setAttribute('aria-expanded', state.isToolsOpen);
};

// 코드에서 쓰는 이름을 사람이 읽는 말로 바꿔 보여준다. 없으면 원래 이름을 그대로 쓴다.
const EVENT_LABELS = { click: '클릭', scroll: '스크롤', submit: '제출', input: '입력', change: '입력 마침', keydown: '키보드', load: '페이지 열기' };
const VALUE_LABELS = { light: '라이트', dark: '다크', day: '낮', dusk: '노을', night: '밤', true: '켜짐', false: '꺼짐' };

const renderStateLogs = () => {
  const [latestLog, ...olderLogs] = stateLogs;
  const { eventName, key, before, after, target } = latestLog;
  const { label } = renderers[key];

  // 가장 최근 변화는 크게, 이벤트 → 이전 상태 → 새 상태 → 렌더링 순서로 보여준다.
  latestChange.innerHTML = `
    <li>${escapeHtml(EVENT_LABELS[eventName] ?? eventName)}</li>
    <li>${label} : ${escapeHtml(VALUE_LABELS[before] ?? before)}</li>
    <li class="flow__now">${label} : ${escapeHtml(VALUE_LABELS[after] ?? after)}</li>
    <li>${target}</li>
  `;

  logList.innerHTML = olderLogs
    .map((log) => `<li>이벤트: ${escapeHtml(log.eventName)} → 상태: ${log.key} ${escapeHtml(log.before)}→${escapeHtml(log.after)} → 렌더링: ${log.target}</li>`)
    .join('');
};

const COMMAND_MESSAGES = {
  idle: '명령어를 적고 Enter를 눌러 보세요.',
  help: 'about: 소개로 이동 / projects: 프로젝트로 이동 / contact: 문의로 이동 / theme: 테마 바꾸기',
  about: '소개로 이동했어요.',
  projects: '프로젝트로 이동했어요.',
  contact: '문의로 이동했어요.',
  theme: '테마를 바꿨어요.',
  unknown: '모르는 명령어예요. help를 입력해 목록을 확인해 보세요.',
};

const renderCommandResult = () => {
  commandResult.textContent = COMMAND_MESSAGES[state.commandResult];
};

/* ---------- 상태와 render 함수 짝짓기 ---------- */

// 어떤 상태가 바뀌면 어디를 다시 그릴지 적은 표. changeState가 이 표를 보고 render를 부른다.
// label은 상태 관찰 창에 보여줄 이름이다.
const renderers = {
  theme: { label: '테마', target: '전체 테마', render: renderTheme },
  isMenuOpen: { label: '메뉴', target: '모바일 메뉴', render: renderMenu },
  isHeaderSolid: { label: '헤더 배경', target: '헤더', render: renderHeader },
  isScrollTopVisible: { label: '맨 위로 버튼', target: '맨 위로 버튼', render: renderScrollTopButton },

  scene: { label: '장면', target: '하늘 그림', render: renderScene },
  jellyfishTarget: { label: '해파리 위치', target: '해파리', render: renderJellyfishTarget },

  projectStatus: { label: '저장소', target: '프로젝트 영역', render: renderProjects },
  projects: { label: '저장소 목록', target: '언어 필터', render: renderLanguageFilters },
  isShowingAll: {
    label: '전체 저장소',
    target: '프로젝트 영역',
    render: () => {
      renderLanguageFilters();
      renderProjects();
    },
  },
  selectedLanguage: {
    label: '필터',
    target: '프로젝트 카드',
    render: () => {
      renderSelectedLanguage();
      renderProjects();
    },
  },

  nameError: { label: '이름 에러', target: '이름 칸', render: () => renderFieldError('name') },
  emailError: { label: '이메일 에러', target: '이메일 칸', render: () => renderFieldError('email') },
  messageError: { label: '메시지 에러', target: '메시지 칸', render: () => renderFieldError('message') },
  submitStatus: { label: '전송', target: '폼 안내', render: renderSubmitStatus },

  isToolsOpen: { label: '관찰 창', target: '관찰 창', render: renderTools },
  commandResult: { label: '명령어', target: '명령어 안내', render: renderCommandResult },
};