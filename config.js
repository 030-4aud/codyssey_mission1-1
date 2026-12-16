// 나중에 바뀔 수 있는 값을 한곳에 모아 둔다.
// 이렇게 하면 아이디나 기준값을 고칠 때 다른 파일을 뒤지지 않아도 된다.

const GITHUB_USERNAME = '030-4aud';

// Formspree 주소를 받으면 여기에 넣는다. 예: 'https://formspree.io/f/abcdwxyz'
// 비어 있으면 검증까지만 하는 데모로 동작한다.
const FORMSPREE_URL = '';

const SCROLL_TOP_OFFSET = 300; // 이만큼 내려오면 "맨 위로" 버튼 표시 (px)
const HEADER_SOLID_OFFSET = 60; // 이만큼 내려오면 헤더 배경색 변경 (px)
const REVEAL_THRESHOLD = 0.2; // 요소가 20% 보이면 등장 애니메이션 시작
const TABLET_WIDTH = 768; // css/style.css의 브레이크포인트와 같은 값 (px)

const MAX_LOGS = 5;

// [장면 넘기기]를 누르면 이 순서로 바뀐다. 이름은 index.html의 data-scene, css의 [data-scene]과 같아야 한다.
const SCENES = ['day', 'dusk', 'night'];

// 목록 맨 앞에 보여줄 대표 저장소. GitHub 설명보다 자세한 소개를 여기에 쓴다.
const FEATURED_PROJECT = {
  name: 'web-final',
  description: '웹개발기초 기말 프로젝트로 만든 영화 사이트예요. TMDB로 영화 목록을, KOBIS로 박스오피스를 불러와 보여줘요.',
  siteUrl: 'https://030-4aud.github.io/web-final/',
};