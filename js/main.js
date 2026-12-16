// 이벤트를 연결하고 첫 화면을 준비한다.
// 이벤트 핸들러는 changeState로 "상태를 바꿔 달라"고만 하고, 화면은 직접 건드리지 않는다.

const THEME_KEY = 'portfolio-theme';
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

/* ---------- 테마 ---------- */

const readSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null; // 저장소 사용이 막힌 브라우저에서는 시스템 설정을 따른다
  }
};

const getSystemTheme = () => (systemDarkQuery.matches ? 'dark' : 'light');

const changeScene = (scene, eventName) => {
  changeState('scene', scene, eventName);
  changeState('jellyfishTarget', getRestingPlace(scene), eventName);
};

// 다크 모드에서는 밤하늘, 라이트 모드에서는 낮 하늘이 어울린다. 그 뒤 [장면 넘기기]로 자유롭게 바꿀 수 있다.
const getSceneForTheme = (theme) => (theme === 'dark' ? 'night' : 'day');

const showNextScene = () => {
  const nextIndex = (SCENES.indexOf(state.scene) + 1) % SCENES.length; // 마지막 다음은 다시 처음
  changeScene(SCENES[nextIndex], 'click');
};

const toggleTheme = (eventName) => {
  const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
  // 장면을 먼저 바꿔야 상태 관찰 창의 가장 최근 기록이 "테마"가 된다.
  changeScene(getSceneForTheme(nextTheme), eventName);
  changeState('theme', nextTheme, eventName);
  // 사용자가 직접 고른 경우에만 저장한다. 시스템 설정까지 저장하면 나중에 시스템을 바꿔도 따라가지 못한다.
  try {
    localStorage.setItem(THEME_KEY, nextTheme);
  } catch {
    // 저장하지 못해도 지금 화면의 테마는 바뀌어야 한다
  }
};

const handleSystemThemeChange = () => {
  // 우선순위: 저장된 사용자 선택 > 시스템 설정
  if (readSavedTheme() !== null) return;
  changeState('theme', getSystemTheme(), '시스템 설정');
  changeScene(getSceneForTheme(state.theme), '시스템 설정');
};

/* ---------- 이동과 스크롤 ---------- */

// 부드럽게 움직일지는 CSS의 scroll-behavior가 정한다. 움직임 줄이기 설정도 CSS에서 함께 처리된다.
const goToSection = (sectionId) => {
  const section = document.querySelector(`#${sectionId}`);
  section.scrollIntoView();
  // 다음 Tab 키가 이동한 섹션부터 시작하도록 포커스도 함께 옮긴다.
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
  history.replaceState(null, '', `#${sectionId}`);
};

const handleAnchorClick = (event) => {
  event.preventDefault(); // 기본 동작은 순간 이동이라, 막고 직접 이동시킨다
  changeState('isMenuOpen', false, 'click');
  goToSection(event.currentTarget.getAttribute('href').slice(1));
};

const handleScroll = () => {
  changeState('isHeaderSolid', window.scrollY >= HEADER_SOLID_OFFSET, 'scroll');
  changeState('isScrollTopVisible', window.scrollY >= SCROLL_TOP_OFFSET, 'scroll');
};

/* ---------- 명령어 창 ---------- */

const toggleTools = () => {
  const willOpen = !state.isToolsOpen;
  changeState('isToolsOpen', willOpen, 'click');
  if (willOpen) goToSection('tools'); // 페이지 아래쪽에서 눌러도 바로 볼 수 있게 데려간다
};

// 기술을 누르면 그 언어로 만든 저장소를 보여준다.
const showProjectsByLanguage = (language) => {
  changeState('isShowingAll', true, 'click');
  changeState('selectedLanguage', language, 'click');
  goToSection('projects');
};

const toggleAllProjects = () => {
  // 줄였을 때 고른 언어가 목록에 없으면 빈 화면이 되므로 필터도 처음으로 되돌린다.
  changeState('selectedLanguage', '전체', 'click');
  changeState('isShowingAll', !state.isShowingAll, 'click');
};

// Map을 쓰면 여기 적은 명령어만 찾는다. 일반 객체는 'constructor' 같은 숨은 이름도 찾아 버린다.
const commands = new Map([
  ['help', () => {}], // 안내 문구만 보여주면 되므로 따로 할 일이 없다
  ['about', () => goToSection('about')],
  ['projects', () => goToSection('projects')],
  ['contact', () => goToSection('contact')],
  ['theme', () => toggleTheme('submit')],
]);

const handleCommandSubmit = (event) => {
  event.preventDefault();
  const commandInput = event.currentTarget.elements.command;
  const commandName = commandInput.value.trim().toLowerCase();
  if (commandName === '') return;

  const isKnownCommand = commands.has(commandName);
  changeState('commandResult', isKnownCommand ? commandName : 'unknown', 'submit');
  if (isKnownCommand) commands.get(commandName)();
  commandInput.value = '';
};

/* ---------- 타이핑 효과 ---------- */

const startTyping = () => {
  if (reducedMotionQuery.matches) return; // 움직임 줄이기 설정에서는 완성된 문장을 그대로 보여준다

  const typing = document.querySelector('#typing');
  const typingShown = document.querySelector('#typing-shown');
  const fullText = document.querySelector('#typing-full').textContent;
  let typedLength = 0;

  typing.classList.add('is-typing');

  const typeNextLetter = () => {
    typedLength += 1;
    typingShown.textContent = fullText.slice(0, typedLength);
    if (typedLength < fullText.length) {
      setTimeout(typeNextLetter, 110);
    } else {
      typing.classList.remove('is-typing');
    }
  };
  setTimeout(typeNextLetter, 500);
};

/* ---------- 이벤트 연결 ---------- */

document.querySelectorAll('.site-header a[href^="#"], .hero__actions a').forEach((link) => {
  link.addEventListener('click', handleAnchorClick);
});

menuButton.addEventListener('click', () => changeState('isMenuOpen', !state.isMenuOpen, 'click'));
themeButton.addEventListener('click', () => toggleTheme('click'));
systemDarkQuery.addEventListener('change', handleSystemThemeChange);

window.addEventListener('scroll', handleScroll, { passive: true });
scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
  // 버튼이 곧 사라지므로, 키보드 사용자가 길을 잃지 않게 로고로 포커스를 옮긴다.
  document.querySelector('.nav__logo').focus({ preventScroll: true });
});

// 필터 버튼과 [다시 시도] 버튼은 나중에 만들어진다.
// 처음부터 있는 부모에 이벤트를 걸어 두면 언제 만들어지든 동작한다. (이벤트 위임)
filterArea.addEventListener('click', ({ target }) => {
  const filterButton = target.closest('button');
  if (filterButton) changeState('selectedLanguage', filterButton.dataset.language, 'click');
});
projectArea.addEventListener('click', ({ target }) => {
  if (!target.closest('#retry-button')) return;
  projectArea.focus({ preventScroll: true }); // 누른 버튼이 사라지므로 포커스를 영역에 남긴다
  loadProjects('click');
});

contactForm.addEventListener('input', handleFieldInput);
contactForm.addEventListener('change', handleFieldChange);
contactForm.addEventListener('submit', handleFormSubmit);

document.querySelector('#scene-button').addEventListener('click', showNextScene);
hero.addEventListener('click', (event) => {
  // 버튼이나 링크를 누른 것은 해파리를 부르려는 행동이 아니다.
  if (event.target.closest('a, button')) return;
  changeState('jellyfishTarget', getTargetFromPointer(event), 'click');
});

document.querySelector('#skill-list').addEventListener('click', ({ target }) => {
  const skillButton = target.closest('button');
  if (skillButton) showProjectsByLanguage(skillButton.dataset.language);
});
moreButton.addEventListener('click', toggleAllProjects);

toolsButton.addEventListener('click', toggleTools);
document.querySelector('#command-form').addEventListener('submit', handleCommandSubmit);

document.addEventListener('keydown', ({ key }) => {
  if (key !== 'Escape') return;
  // 닫히는 쪽 안에 있던 포커스가 사라지지 않도록 여는 버튼으로 돌려보낸다.
  if (state.isMenuOpen) {
    changeState('isMenuOpen', false, 'keydown');
    menuButton.focus();
  } else if (state.isToolsOpen) {
    changeState('isToolsOpen', false, 'keydown');
    toolsButton.focus();
  }
});

/* ---------- 첫 화면 준비 ---------- */

const init = () => {
  changeState('theme', readSavedTheme() ?? getSystemTheme(), 'load');
  changeScene(getSceneForTheme(state.theme), 'load');
  renderTheme(); // 첫 값이 기본값과 같으면 changeState가 그리지 않으므로 한 번 직접 그린다
  renderSubmitStatus();
  renderCommandResult();
  handleScroll(); // 새로고침하면 스크롤 위치가 남아 있을 수 있다

  // 긴 섹션 전체를 관찰하면 작은 화면에서 20%가 한 번에 보이지 않을 수 있어 작은 단위로 관찰한다.
  observeReveal(document.querySelectorAll('.section__title, .about, .story, .skills > li, .field, .form__bottom'));

  startJellyfish();
  startTyping();
  loadProjects('load');
};

init();