// 한 페이지 기본값은 30개다. 저장소가 41개라 그대로 부르면 뒤쪽이 빠지므로 최대치인 100개를 요청한다.
const REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`;

const CACHE_KEY = 'portfolio-projects';
const CACHE_MINUTES = 10;

// 주소 뒤의 ?mock=error 같은 값을 읽는다. 인터넷을 끊지 않고도 각 화면을 확인하기 위해서다.
const mockStatus = new URLSearchParams(window.location.search).get('mock');

// GitHub 응답에는 값이 수십 개 들어 있다. 필요한 것만 골라 우리 이름으로 바꿔 둔다.
const toProject = ({ name, description, language, stargazers_count: stars, html_url: repoUrl, homepage }) => {
  const isFeatured = name === FEATURED_PROJECT.name;
  // homepage에는 아무 글자나 적을 수 있어서, 실제 웹 주소이고 저장소 주소와 다를 때만 쓴다.
  const isUsableHomepage = /^https?:\/\//.test(homepage ?? '') && homepage !== repoUrl;

  return {
    name,
    description: isFeatured ? FEATURED_PROJECT.description : description ?? '아직 설명이 없어요.',
    language: language ?? '기타',
    stars,
    repoUrl,
    siteUrl: isFeatured ? FEATURED_PROJECT.siteUrl : isUsableHomepage ? homepage : '',
  };
};

const toProjects = (repos) => {
  const projects = repos
    .filter(({ fork }) => !fork) // 친구 저장소를 포크한 것은 내 작업물이 아니다
    .toSorted((a, b) => b.updated_at.localeCompare(a.updated_at)) // 최근에 고친 순서
    .map(toProject);

  // 대표 프로젝트를 맨 앞으로 옮긴다.
  return [
    ...projects.filter(({ name }) => name === FEATURED_PROJECT.name),
    ...projects.filter(({ name }) => name !== FEATURED_PROJECT.name),
  ];
};

// 새로고침할 때마다 호출하면 시간당 60회 제한에 금방 닿는다. 성공한 결과를 10분 동안 재사용한다.
const readCachedProjects = () => {
  try {
    const { savedAt, projects } = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    const isFresh = Date.now() - savedAt < CACHE_MINUTES * 60 * 1000;
    return isFresh ? projects : null;
  } catch {
    return null; // 저장된 값이 없거나 깨졌으면 새로 불러오면 된다
  }
};

const saveCachedProjects = (projects) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), projects }));
  } catch {
    // 저장 공간을 못 쓰는 환경이어도 화면은 정상이어야 하므로 그냥 넘어간다
  }
};

const showProjects = (projects, eventName) => {
  // 필터 버튼을 먼저 준비한 뒤 카드를 보여준다.
  changeState('projects', projects, eventName);
  changeState('projectStatus', projects.length === 0 ? 'empty' : 'success', eventName);
};

const loadProjects = async (eventName) => {
  if (state.projectStatus === 'loading') return; // 연달아 눌러도 한 번만 호출한다

  changeState('projectStatus', 'loading', eventName);

  if (mockStatus === 'loading') return;
  if (mockStatus === 'empty') {
    showProjects([], 'mock');
    return;
  }

  const cachedProjects = mockStatus ? null : readCachedProjects();
  if (cachedProjects) {
    showProjects(cachedProjects, '저장된 결과');
    return;
  }

  try {
    if (mockStatus === 'error') throw new Error('mock 에러');

    const response = await fetch(REPOS_URL);

    // fetch는 인터넷이 끊겼을 때만 에러를 던진다. 403이나 404는 직접 확인해야 한다.
    if (response.status === 403 || response.status === 429) {
      changeState('projectStatus', 'rateLimit', 'API 응답');
      return;
    }
    if (!response.ok) throw new Error(`GitHub 응답 코드 ${response.status}`);

    const repos = await response.json();
    const projects = toProjects(repos);
    saveCachedProjects(projects);
    showProjects(projects, 'API 응답');
  } catch (error) {
    console.error('저장소를 불러오지 못했습니다.', error);
    changeState('projectStatus', 'error', 'API 응답');
  }
};
