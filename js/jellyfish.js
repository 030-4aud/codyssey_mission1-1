// 하늘 위의 해파리: 하늘을 누르면 해파리가 그곳으로 헤엄쳐 간다.
// 그림 파일은 한 장뿐이다. 그림을 가로로 얇게 썰어 한 줄씩 옆으로 밀면 촉수가 흔들리는 것처럼 보인다.

const hero = document.querySelector('#home');
const film = document.querySelector('#film');
const jellyfishCanvas = document.querySelector('#jellyfish-canvas');
const pen = jellyfishCanvas.getContext('2d');

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const jellyfishImage = new Image();
jellyfishImage.src = 'images/jellyfish.webp';

const BELL_RATIO = 0.36; // 그림의 위쪽 36%는 갓이라서 흔들지 않는다
const SLICE_HEIGHT = 2; // 그림을 써는 두께 (px)

// 장면마다 수평선 높이가 달라서, 물에 비친 모습을 시작할 위치(%)를 따로 적어 둔다.
const HORIZON = { day: 72, dusk: 72, night: 88 };

// 해파리가 쉬는 자리. 장면이 바뀌면 이곳으로 옮겨 간다.
const RESTING_PLACE = { day: { x: 74, y: 40 }, dusk: { x: 68, y: 36 }, night: { x: 76, y: 42 } };

// 지금 위치는 1초에 60번 바뀐다. state에 넣으면 상태 기록이 이것으로 가득 차서 따로 둔다.
const position = { x: 80, y: 62 };
let tilt = 0;
let isFilmVisible = true;

const isSmallScreen = () => window.innerWidth < TABLET_WIDTH;

// 휴대폰에서는 하늘 그림이 좁게 잘려 보이므로 가운데 쪽에서 쉰다.
const getRestingPlace = (scene) => {
  const { x, y } = RESTING_PLACE[scene];
  return { x: isSmallScreen() ? 56 : x, y };
};

const limitBetween = (value, min, max) => Math.min(Math.max(value, min), max);

// 촉수가 흔들린 모습을 먼저 보이지 않는 캔버스에 원본 크기로 그린 뒤, 완성된 그림을 화면에 옮긴다.
// 화면에 바로 한 줄씩 줄여 그리면 줄 사이에 가느다란 금이 보인다.
const swayCanvas = document.createElement('canvas');
const swayPen = swayCanvas.getContext('2d');

const updateSwayingImage = (seconds) => {
  const { width, height } = swayCanvas;
  swayPen.clearRect(0, 0, width, height);

  for (let y = 0; y < height; y += SLICE_HEIGHT) {
    const depth = Math.max(0, y / height - BELL_RATIO); // 갓 아래로 얼마나 내려왔는지. 아래일수록 크게 흔들린다
    const sway = Math.sin(seconds * 1.7 - y / 60) * depth * width * 0.09;
    // drawImage(그림, 잘라 낼 위치와 크기 4개, 놓을 위치와 크기 4개)
    swayPen.drawImage(jellyfishImage, 0, y, width, SLICE_HEIGHT, sway, y, width, SLICE_HEIGHT);
  }
};

const drawSwayingImage = (width) => {
  const height = (width * swayCanvas.height) / swayCanvas.width;
  pen.drawImage(swayCanvas, -width / 2, -height * 0.3, width, height); // 갓 근처가 회전의 중심이 된다
};

const drawJellyfish = (seconds) => {
  const { clientWidth, clientHeight } = film;
  const width = clientWidth * (isSmallScreen() ? 0.4 : 0.22);
  const breath = Math.sin(seconds * 1.7) * 0.03; // 갓을 오므렸다 펴는 숨쉬기
  const x = (position.x / 100) * clientWidth;
  const y = (position.y / 100) * clientHeight + Math.sin(seconds * 0.9) * 7; // 둥실둥실
  const horizonY = (HORIZON[state.scene] / 100) * clientHeight;

  updateSwayingImage(seconds);
  pen.clearRect(0, 0, clientWidth, clientHeight);

  // 1. 물에 비친 모습: 수평선 아래에만, 위아래를 뒤집어 흐리게 그린다.
  pen.save();
  pen.beginPath();
  pen.rect(0, horizonY, clientWidth, clientHeight - horizonY);
  pen.clip();
  pen.globalAlpha = 0.34;
  pen.translate(x, horizonY + (horizonY - y) * 0.62);
  pen.rotate(-tilt);
  pen.scale(1, -0.62);
  drawSwayingImage(width);
  pen.restore();

  // 2. 하늘의 해파리
  pen.save();
  pen.translate(x, y);
  pen.rotate(tilt);
  pen.scale(1 + breath, 1 - breath);
  drawSwayingImage(width);
  pen.restore();
};

const moveTowardTarget = () => {
  // 남은 거리의 1.8%씩 다가간다. 멀면 빠르고 가까우면 느려져서 헤엄치듯 멈춘다.
  const distanceX = state.jellyfishTarget.x - position.x;
  const distanceY = state.jellyfishTarget.y - position.y;
  position.x += distanceX * 0.018;
  position.y += distanceY * 0.018;

  const nextTilt = limitBetween(distanceX * 0.018, -0.45, 0.45); // 가는 쪽으로 몸을 기울인다
  tilt += (nextTilt - tilt) * 0.04;
};

const runJellyfishFrame = (time) => {
  // 화면 밖에 있을 때는 그리지 않아 배터리를 아낀다.
  if (isFilmVisible) {
    moveTowardTarget();
    drawJellyfish(time / 1000);
  }
  requestAnimationFrame(runJellyfishFrame);
};

// 움직임 줄이기 설정에서는 헤엄치지 않고, 바뀐 자리에 한 번만 그린다.
const drawStillJellyfish = () => {
  position.x = state.jellyfishTarget.x;
  position.y = state.jellyfishTarget.y;
  drawJellyfish(0);
};

const renderJellyfishTarget = () => {
  if (reducedMotionQuery.matches) drawStillJellyfish();
};

const resizeJellyfishCanvas = () => {
  // 고해상도 화면에서 흐려지지 않도록 실제 픽셀 수에 맞춰 캔버스를 키운다.
  const pixelRatio = Math.min(window.devicePixelRatio, 2);
  jellyfishCanvas.width = film.clientWidth * pixelRatio;
  jellyfishCanvas.height = film.clientHeight * pixelRatio;
  pen.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  if (reducedMotionQuery.matches) drawStillJellyfish();
};

const getTargetFromPointer = ({ clientX, clientY }) => {
  const { left, top, width, height } = film.getBoundingClientRect();
  // 큰 화면에서는 왼쪽에 인사말이 있으니, 글자를 가리지 않게 오른쪽 절반에서만 헤엄친다.
  const minX = isSmallScreen() ? 22 : 56;
  return {
    x: limitBetween(((clientX - left) / width) * 100, minX, 88),
    y: limitBetween(((clientY - top) / height) * 100, 20, 58),
  };
};

const startJellyfish = async () => {
  await jellyfishImage.decode(); // 그림을 다 불러온 뒤에 그려야 빈 화면이 나오지 않는다
  swayCanvas.width = jellyfishImage.naturalWidth;
  swayCanvas.height = jellyfishImage.naturalHeight;
  new ResizeObserver(resizeJellyfishCanvas).observe(film);
  new IntersectionObserver(([{ isIntersecting }]) => {
    isFilmVisible = isIntersecting;
  }).observe(film);
  if (!reducedMotionQuery.matches) requestAnimationFrame(runJellyfishFrame);
};