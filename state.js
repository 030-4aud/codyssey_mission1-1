// 화면에 영향을 주는 값은 모두 이 객체에 모은다.
// 화면(DOM)을 읽어서 현재 상태를 추측하지 않고, 항상 이 객체를 기준으로 화면을 그리기 위해서다.
const state = {
  theme: 'light', // 'light' | 'dark'
  isMenuOpen: false,
  isHeaderSolid: false,
  isScrollTopVisible: false,

  projectStatus: 'idle', // 'idle' | 'loading' | 'success' | 'empty' | 'error' | 'rateLimit'
  projects: [],
  isShowingAll: false, // false면 대표 프로젝트만 보여준다
  selectedLanguage: '전체',

  // 입력한 값 자체는 개인정보라서 state에 넣지 않는다. 에러 문구만 보관한다.
  nameError: '',
  emailError: '',
  messageError: '',
  submitStatus: 'idle', // 'idle' | 'sending' | 'success' | 'demo' | 'error'

  scene: 'day', // 'day' | 'dusk' | 'night'
  jellyfishTarget: { x: 74, y: 40 }, // 해파리가 향하는 곳. 하늘 그림 크기에 대한 %

  isToolsOpen: false,
  commandResult: 'idle', // 'idle' | 명령어 이름 | 'unknown'
};

// 최근 상태 변화 기록. 패널이 보여줄 내용이다.
let stateLogs = [];

// 패널이 작아서 배열은 개수로, 긴 문구는 앞부분만 적는다.
const formatForLog = (value) => {
  if (Array.isArray(value)) return `${value.length}개`;
  if (value === '') return '없음';
  if (typeof value === 'object') return `${Math.round(value.x)},${Math.round(value.y)}`; // 해파리 위치
  const text = String(value);
  return text.length > 12 ? `${text.slice(0, 12)}…` : text;
};

// 상태를 바꾸는 유일한 통로.
// 모든 변경이 여기를 지나가므로 "기록"과 "다시 그리기"를 빠뜨릴 수 없다.
const changeState = (key, nextValue, eventName) => {
  const previousValue = state[key];

  // scroll 이벤트는 1초에 수십 번 일어난다. 값이 그대로면 다시 그릴 이유가 없다.
  if (previousValue === nextValue) return;

  state[key] = nextValue;

  const { target, render } = renderers[key]; // renderers는 render.js에 있다
  const newLog = {
    eventName,
    key,
    before: formatForLog(previousValue),
    after: formatForLog(nextValue),
    target,
  };
  stateLogs = [newLog, ...stateLogs].slice(0, MAX_LOGS);

  render();
  renderStateLogs();
};