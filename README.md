<div align="center">

# 허은서 자기소개 사이트

[사이트 열기](https://030-4aud.github.io/codyssey_mission1-1/) · [저장소](https://github.com/030-4aud/codyssey_mission1-1)

</div>

---

React, jQuery, Bootstrap 같은 라이브러리 없이 만들었습니다.
버튼 하나를 눌렀을 때 **이벤트 → 상태 변경 → 화면 업데이트**가 어떻게 이어지는지, 코드와 화면 양쪽에서 보이게 하는 것이 목표였습니다.

## 목차

| 과제 목표 | 보너스 과제 | 프로젝트 정보 |
|---|---|---|
| [1. 시맨틱 태그와 구조](#1-시맨틱-태그와-구조) | [1. 프로젝트 필터링](#보너스-1-프로젝트-필터링) | [나만의 특별한 요소](#나만의-특별한-요소) |
| [2. Flexbox와 Grid](#2-flexbox와-grid) | [2. 타이핑 효과](#보너스-2-타이핑-효과) | [폴더 구조](#폴더-구조) |
| [3. DOM 선택과 이벤트](#3-dom-선택과-이벤트) | [3. 시스템 다크 모드 감지](#보너스-3-시스템-다크-모드-감지) | [기준값](#기준값) |
| [4. 화살표 함수, 구조분해, map/filter](#4-화살표-함수-구조분해-할당-mapfilter) | | [사용 기술](#사용-기술) |
| [5. fetch와 async/await](#5-fetch와-asyncawait) | | [스스로 설명해 보기](#스스로-설명해-보기) |
| [6. 이벤트 → 상태 → DOM](#6-이벤트--상태-변경--dom-업데이트) | | |

---

# 과제 목표

## 1. 시맨틱 태그와 구조

> **한 줄 요약** — `div`는 "상자"라는 뜻뿐이지만, 시맨틱 태그는 "이 상자가 무엇인지"까지 알려 줍니다.

<p align="center"><img src="images/readme/semantic.webp" alt="페이지 전체에 header, nav, main, section, article, footer 영역을 표시한 그림" width="620"></p>

### 왜 사용할까?

- **화면을 소리로 듣는 사람**이 스크린 리더로 메뉴나 본문에 바로 건너뛸 수 있습니다.
- **검색 엔진**이 어디가 핵심 내용인지 알 수 있습니다.
- **코드를 읽는 사람**이 `</div></div></div>` 속에서 헤매지 않습니다.

### 어떤 기준으로 나눴을까?

태그를 고를 때마다 "이 부분을 한마디로 부르면 뭘까?"를 물었습니다.

| 태그 | 사용한 곳 | 고른 이유 |
|---|---|---|
| `<header>` | 맨 위 영역 | 사이트를 소개하는 머리말이라서 |
| `<nav>` | HOME과 메뉴 | 다른 곳으로 이동하는 링크 모음이라서 |
| `<main>` | Hero부터 CONTACT까지 | 이 페이지의 핵심 내용이라서. 페이지에 하나만 둡니다 |
| `<section>` | ABOUT, SKILLS, PROJECTS 등 | 제목을 붙일 수 있는 주제 하나라서 |
| `<article>` | 프로젝트 카드 | 카드 하나만 떼어 놓아도 뜻이 통해서 |
| `<footer>` | 저작권, GitHub 링크 | 페이지를 마무리하는 정보라서 |
| `<div>` | `.section__body`, `.cards` | 뜻 없이 **배치만** 하려고 묶은 것이라서 |

`div`를 쓰면 안 되는 것이 아니라, **뜻이 있으면 그 뜻을 가진 태그를 먼저 고르는 것**이 기준입니다.

---

## 2. Flexbox와 Grid

> **한 줄 요약** — 한 줄로 늘어놓을 때는 Flexbox, 가로세로 칸을 맞출 때는 Grid를 씁니다.

| | Flexbox | Grid |
|---|---|---|
| 방향 | 한 방향 (가로 **또는** 세로) | 두 방향 (가로 **와** 세로) |
| 비유 | 빨랫줄에 옷 널기 | 바둑판에 돌 놓기 |
| 고르는 때 | 메뉴, 버튼 줄처럼 내용 크기대로 놓을 때 | 카드 목록처럼 칸을 똑같이 맞출 때 |
| 사용한 곳 | 내비게이션 | 프로젝트 카드, 섹션의 제목과 내용 |

### 내비게이션은 Flexbox

<p><img src="images/readme/flexbox.webp" alt="HOME은 왼쪽, 메뉴와 버튼은 오른쪽에 놓인 내비게이션" width="100%"></p>

메뉴는 한 줄이고 글자 수만큼만 자리를 차지하면 되므로 Flexbox를 골랐습니다.

```css
.nav {
  display: flex;
  align-items: center;   /* 세로 가운데 맞춤 */
}

.nav__logo {
  margin-right: auto;    /* 남는 공간을 모두 가져가 메뉴를 오른쪽으로 민다 */
}
```

### 프로젝트 카드는 Grid

<p><img src="images/readme/grid.webp" alt="화면 너비 1280px에서 3열, 768px에서 2열, 375px에서 1열로 바뀌는 카드" width="100%"></p>

카드는 줄과 칸이 모두 맞아야 깔끔하므로 Grid를 골랐습니다.

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14.5rem), 1fr));
  gap: 1rem;
}
```

암호처럼 보이지만 풀어 읽으면 간단합니다.

| 코드 | 뜻 |
|---|---|
| `minmax(… 14.5rem, 1fr)` | 카드는 최소 14.5rem(232px), 자리가 남으면 똑같이 나눠 갖기 |
| `auto-fit` | 들어가는 만큼 칸을 알아서 만들기 |
| `min(100%, …)` | 화면이 카드보다 좁으면 화면 너비에 맞추기 |

그래서 카드 칸 수를 바꾸는 미디어 쿼리를 따로 쓰지 않아도 **3열 → 2열 → 1열**로 바뀝니다.

### 섹션의 제목과 내용도 Grid

큰 화면에서는 왼쪽 칸에 제목, 오른쪽 칸에 내용을 둡니다. 제목 칸의 너비를 CSS 변수로 정해 두어서, ABOUT부터 CONTACT까지 모든 내용이 **같은 세로선에서 시작**합니다.

```css
/* 768px 이상에서 적용 */
.section {
  display: grid;
  grid-template-columns: var(--title-column) minmax(0, 1fr);
}
```
### 반응형은 모바일 퍼스트

모바일 스타일을 **기본값**으로 두고 `min-width`로 넓은 화면에 필요한 것만 **점진적으로 확장**하면, 모바일에서 불필요한 스타일 덮어쓰기와 이미지 다운로드가 줄어 **성능**에도 유리하기 때문에 모바일 퍼스트를 택했습니다.

| 화면 너비 | 더해지는 것 |
|---|---|
| 기본값 (모바일) | 한 줄 배치, 햄버거 메뉴 |
| 768px 이상 | 펼친 메뉴, 왼쪽 제목과 오른쪽 내용의 2칸 배치 |
| 1024px 이상 | 더 넓은 여백, 구름과 해파리 장식 |

```css
.decor { display: none; }      /* 기본값: 모바일에서는 장식 그림을 받지 않는다 */

@media (min-width: 1024px) {
  .decor { display: block; }   /* 넓은 화면에서만 더한다 */
}
```
---

## 3. DOM 선택과 이벤트

> **한 줄 요약** — `querySelector`로 **누구에게**, `addEventListener`로 **언제 무엇을** 할지 정합니다.

<p><img src="images/readme/event-menu.webp" alt="햄버거 버튼을 누르기 전과 누른 뒤의 모바일 화면" width="100%"></p>

햄버거 메뉴가 열리는 과정을 세 단계로 따라가 보겠습니다.

**① 요소를 찾아 이름을 붙입니다.** — [`js/render.js`](js/render.js)

```js
const menuButton = document.querySelector('#menu-button');
const navMenu = document.querySelector('#nav-menu');
```

`querySelector`는 CSS 선택자와 맞는 **첫 번째 하나**를, `querySelectorAll`은 **전부**를 찾습니다.

**② "클릭되면 이 일을 해 줘"라고 맡겨 둡니다.** — [`js/main.js`](js/main.js)

```js
menuButton.addEventListener('click', () => changeState('isMenuOpen', !state.isMenuOpen, 'click'));
```

함수는 지금 실행되는 것이 아니라 **클릭이 일어났을 때** 실행됩니다. `!`는 열림과 닫힘을 뒤집습니다.

**③ 바뀐 상태를 화면에 옮깁니다.** — [`js/render.js`](js/render.js)

```js
const renderMenu = () => {
  navMenu.classList.toggle('active', state.isMenuOpen);
  menuButton.setAttribute('aria-expanded', state.isMenuOpen);
  // …
};
```

`active` 클래스가 붙으면 CSS의 `.nav__menu.active { display: block; }`이 메뉴를 보여 줍니다.

### 알아 두면 좋은 두 가지

- **`defer`가 필요한 이유** — HTML을 다 읽기 전에 `querySelector`가 실행되면 아직 없는 요소를 찾다가 `null`을 받습니다. `<script defer>`는 HTML을 모두 읽은 뒤에 실행합니다.
- **나중에 생기는 버튼은 부모에게 맡기기** — 필터 버튼은 API 응답이 온 뒤에 만들어집니다. 그래서 처음부터 있는 부모에 이벤트를 걸고, 실제로 눌린 버튼을 찾습니다. 이것을 **이벤트 위임**이라고 합니다.

```js
filterArea.addEventListener('click', ({ target }) => {
  const filterButton = target.closest('button');
  if (filterButton) changeState('selectedLanguage', filterButton.dataset.language, 'click');
});
```

---

## 4. 화살표 함수, 구조분해 할당, map/filter

> **한 줄 요약** — 같은 일을 **짧고 읽기 쉽게**, 원본 데이터를 **망가뜨리지 않고** 하기 위한 문법입니다.

GitHub이 보내 준 저장소 목록이 카드가 되기까지, 네 가지가 모두 쓰입니다.

```mermaid
flowchart LR
  A["GitHub 저장소 목록"] -->|"filter"| B["내가 만든 것만"]
  B -->|"map + 구조분해"| C["필요한 값만 담은 객체"]
  C -->|"filter"| D["고른 언어만"]
  D -->|"map + 템플릿 리터럴"| E["HTML 카드"]
```

### 화살표 함수: 함수를 짧게

```js
// 이전 방식
function getSystemTheme() {
  return systemDarkQuery.matches ? 'dark' : 'light';
}

// 화살표 함수: 값 하나만 돌려줄 때는 return도 생략
const getSystemTheme = () => (systemDarkQuery.matches ? 'dark' : 'light');
```

`map`이나 `addEventListener`처럼 **함수를 다른 함수에 건네줄 때** 특히 깔끔해집니다.

### 구조분해 할당: 필요한 것만 꺼내기

저장소 하나에는 값이 수십 개 들어 있습니다. 그중 쓸 것만 이름표를 붙여 꺼냅니다.

```js
// 객체: 이름으로 꺼낸다. stargazers_count는 stars라는 짧은 이름으로 바꾼다
const toProject = ({ name, description, language, stargazers_count: stars /* … */ }) => { /* … */ };

// 배열: 순서로 꺼낸다. 첫 번째는 latestLog, 나머지는 olderLogs
const [latestLog, ...olderLogs] = stateLogs;
```

`repo.name`, `repo.language`처럼 `repo.`를 반복하지 않아도 되고, 이 함수가 어떤 값을 쓰는지 첫 줄만 봐도 알 수 있습니다.

### map과 filter: 배열을 다루는 도구

| 메서드 | 하는 일 | 개수 | 비유 |
|---|---|---|---|
| `filter` | 조건에 맞는 것만 **남긴다** | 줄어들 수 있다 | 체로 거르기 |
| `map` | 하나하나를 다른 것으로 **바꾼다** | 그대로 | 반죽마다 쿠키로 굽기 |
| `forEach` | 하나하나에 **일을 시킨다** | 새 배열을 만들지 않는다 | 한 명씩 이름 부르기 |

```js
// 친구 저장소를 포크한 것은 빼고, 최근에 고친 순서로, 필요한 값만 담는다 (js/api.js)
const projects = repos
  .filter(({ fork }) => !fork)
  .toSorted((a, b) => b.updated_at.localeCompare(a.updated_at))
  .map(toProject);

// 데이터 하나를 카드 하나로 바꿔 화면에 넣는다 (js/render.js)
projectArea.innerHTML = `<div class="cards">${visibleProjects.map(createProjectCard).join('')}</div>`;
```

`map`과 `filter`는 **원래 배열을 건드리지 않고 새 배열을 만듭니다.** 그래서 "Python"만 골라 본 뒤 "전체"로 돌아가도 `state.projects`에 원본이 그대로 남아 있어, GitHub에 다시 요청하지 않아도 됩니다.

`forEach`는 결과를 모을 필요 없이 일만 시킬 때 씁니다. 폼을 제출하면 입력칸을 하나씩 검사하는 곳이 그렇습니다.

```js
FIELD_NAMES.forEach((fieldName) => validateField(fieldName, 'submit'));
```

---

## 5. fetch와 async/await

> **한 줄 요약** — 응답을 기다리는 동안, 성공했을 때, 실패했을 때의 화면을 **모두** 준비합니다.

<p><img src="images/readme/api-states.webp" alt="로딩, 성공, 실패, 빈 상태의 프로젝트 영역" width="100%"></p>

### 기다림을 다루는 방법

서버 응답은 언제 올지 모릅니다. `await`는 **응답이 올 때까지 이 함수만 잠시 멈추라**는 뜻이고, 그동안에도 스크롤과 버튼은 그대로 동작합니다. `await`는 `async`를 붙인 함수 안에서 씁니다.

아래는 [`js/api.js`](js/api.js)의 `loadProjects`에서 핵심만 남긴 코드입니다.

```js
const loadProjects = async (eventName) => {
  changeState('projectStatus', 'loading', eventName);   // ① 로딩 화면

  try {
    const response = await fetch(REPOS_URL);            // ② 응답을 기다린다

    if (response.status === 403 || response.status === 429) {
      changeState('projectStatus', 'rateLimit', 'API 응답');
      return;                                           // ③ 호출 횟수 초과
    }
    if (!response.ok) throw new Error(`GitHub 응답 코드 ${response.status}`);

    const repos = await response.json();                // ④ 응답을 배열로 바꾼다
    showProjects(toProjects(repos), 'API 응답');         // ⑤ 성공 또는 빈 화면
  } catch (error) {
    changeState('projectStatus', 'error', 'API 응답');   // ⑥ 실패 화면
  }
};
```

### 상태 하나가 화면 하나

`renderProjects`는 `projectStatus` 값만 보고 다섯 화면 중 하나를 그립니다.

| `projectStatus` | 언제 | 화면 |
|---|---|---|
| `loading` | 요청을 보낸 직후 | 스피너와 "로딩 중..." |
| `success` | 저장소를 받았을 때 | 카드 목록과 필터 버튼 |
| `empty` | 저장소가 0개일 때 | "표시할 프로젝트가 없습니다" |
| `error` | 인터넷이 끊겼거나 서버 오류일 때 | "프로젝트를 불러올 수 없습니다"와 [다시 시도] |
| `rateLimit` | 호출 횟수를 넘겼을 때 | 같은 에러 화면에 기다려 달라는 안내 추가 |

### 놓치기 쉬운 점

- **`fetch`는 403, 404를 에러로 여기지 않습니다.** "거절한다"는 답도 답을 받은 것이기 때문입니다. 그래서 `response.ok`를 직접 확인합니다.
- **한 번에 30개만 옵니다.** 저장소가 30개를 넘어 `?per_page=100`을 붙였습니다.
- **로그인 없이는 시간당 60번만 부를 수 있습니다.** 성공한 결과를 10분 동안 저장해 두고 다시 씁니다.

### 받은 글자를 안전하게 보여 주기

저장소 설명에 `<img onerror=...>` 같은 글이 들어 있으면 `innerHTML`은 그것을 진짜 태그로 실행할 수 있습니다. 그래서 `escapeHtml`로 `<`를 `&lt;`로 바꿔 **글자로만** 보이게 했습니다. 이것을 이스케이프라고 합니다.

| 방법 | 태그를 해석하나? | 사용한 곳 |
|---|---|---|
| `textContent` | 하지 않아서 그대로 써도 안전 | 에러 문구, 안내 문구 |
| `innerHTML` | 하기 때문에 이스케이프가 필요 | 프로젝트 카드, 필터 버튼 |

### 각 화면을 직접 확인하기

주소 뒤에 `?mock=loading`, `?mock=error`, `?mock=empty`를 붙이면 인터넷을 끊지 않고도 각 화면을 볼 수 있습니다.

---

## 6. 이벤트 → 상태 변경 → DOM 업데이트

> **한 줄 요약** — 버튼은 화면을 직접 바꾸지 않습니다. **상태만 바꾸면 화면이 따라옵니다.**

<p><img src="images/readme/state-flow.webp" alt="테마 버튼을 누르기 전 라이트 화면과 누른 뒤 다크 화면" width="100%"></p>

### 테마 버튼을 누르면 생기는 일

```mermaid
flowchart LR
  A["이벤트<br/>테마 버튼 click"] --> B["상태 변경<br/>theme: light → dark"]
  B --> C["render 함수<br/>renderTheme()"]
  C --> D["DOM 업데이트<br/>html data-theme=dark"]
  D --> E["CSS 변수 교체<br/>전체 색이 바뀜"]
```

| 단계 | 파일 | 하는 일 |
|---|---|---|
| 이벤트 | [`js/main.js`](js/main.js) | 클릭을 듣고 `toggleTheme` 실행 |
| 상태 변경 | [`js/state.js`](js/state.js) | `changeState('theme', 'dark', 'click')` |
| DOM 업데이트 | [`js/render.js`](js/render.js) | `renderTheme`이 `<html>`의 `data-theme`을 변경 |
| 스타일 | [`css/style.css`](css/style.css) | `[data-theme='dark']`의 색상 변수 적용 |

### 모든 변경은 한곳을 지나갑니다

```js
const changeState = (key, nextValue, eventName) => {
  const previousValue = state[key];
  if (previousValue === nextValue) return;      // 값이 그대로면 다시 그리지 않는다

  state[key] = nextValue;                       // 1. 상태를 바꾸고
  const { target, render } = renderers[key];    // 2. 이 상태를 그리는 함수를 찾아
  // … 변화를 기록하고
  render();                                     // 3. 화면을 다시 그린다
  renderStateLogs();
};
```

이 과정은 사이트에서 직접 볼 수 있습니다. 오른쪽 위 **⌘ 버튼**을 누르고 다른 버튼을 눌러 보세요.

<p><img src="images/readme/state-log.webp" alt="클릭, 테마 라이트, 테마 다크, 전체 테마 순서로 기록된 상태 관찰 창" width="100%"></p>

### 왜 바로 화면을 바꾸지 않을까?

테마를 바꾸는 방법은 **버튼 클릭, 명령어 `theme`, 시스템 설정 변경** 세 가지입니다. 각각 화면을 직접 고치면 같은 코드가 세 군데 생기고, 한 곳만 빠뜨려도 화면이 서로 어긋납니다. 상태를 거치면 셋 다 `changeState`만 부르면 됩니다.

모든 것을 상태로 다루지는 않았습니다. 화면의 **내용과 모양**은 render 함수가 맡고, 스크롤 이동이나 입력칸 비우기처럼 **한 번 하고 끝나는 동작**은 기억할 상태가 없으므로 해당 함수가 직접 합니다.

### 네 가지 기능이 같은 흐름을 씁니다

| 이벤트 | 바뀌는 상태 | 다시 그리는 화면 |
|---|---|---|
| 테마 버튼 클릭 | `theme` | 전체 색상 |
| API 응답 도착 | `projectStatus` | 프로젝트 영역 |
| 폼 입력 | `nameError`, `emailError`, `messageError` | 입력칸 아래 에러 문구 |
| 필터 버튼 클릭 | `selectedLanguage` | 프로젝트 카드 |

### 해파리도 같은 흐름으로 움직입니다

<p><img src="images/readme/jellyfish.webp" alt="하늘을 누르면 해파리가 그곳으로 헤엄쳐 가는 모습" width="100%"></p>

1. **이벤트** — 하늘을 클릭합니다.
2. **상태 변경** — 해파리가 갈 곳을 저장합니다. `changeState('jellyfishTarget', { x, y }, 'click')`
3. **화면 업데이트** — `runJellyfishFrame`이 매 순간 `state.jellyfishTarget`을 읽어 조금씩 다가가며 그립니다.

움직임의 핵심은 **남은 거리의 1.8%씩 다가가기**입니다. ([`js/jellyfish.js`](js/jellyfish.js))

```js
const distanceX = state.jellyfishTarget.x - position.x;
position.x += distanceX * 0.018;
```

100만큼 남았으면 1.8, 10만큼 남았으면 0.18만 움직입니다. 그래서 따로 속도를 줄이지 않아도 **가까워질수록 저절로 느려집니다.**

- **촉수**는 그림을 가로로 얇게 썰어 한 줄씩 옆으로 밀어 그린 것입니다. 미는 거리를 `Math.sin`으로 정해 물결처럼 왔다 갔다 하고, 아래로 갈수록 크게 밉니다.
- **지금 위치**(`position`)는 1초에 수십 번 바뀌므로 `state`에 넣지 않았습니다. 넣으면 상태 관찰 창이 전부 이 기록으로 채워집니다.

### 장면 넘기기: JavaScript와 CSS의 역할 나누기

<p><img src="images/readme/scenes.webp" alt="낮, 노을, 밤으로 바뀌는 하늘" width="100%"></p>

[장면 넘기기]를 누르면 `scene`이 다음 값으로 바뀌고, `renderScene`은 `data-scene` 속성만 고칩니다. 세 장이 나란히 이어진 필름을 옆으로 미는 일은 CSS가 합니다.

```css
[data-scene='dusk'] .film__strip {
  transform: translateX(calc(-100% - 1.5rem));
}
```

JavaScript는 **지금 무슨 장면인지**만 알고, **어떻게 보일지**는 CSS가 맡습니다. 다크 모드의 `data-theme`과 같은 방식입니다.

### React와 비교하면

| 이 프로젝트 | React |
|---|---|
| `state` 객체 | `useState`로 만든 값 |
| `changeState('theme', 'dark', 'click')` | `setTheme('dark')` |
| `renderers` 표에서 render 함수를 찾아 실행 | React가 알아서 다시 렌더링 |
| `createProjectCard(project)` | `<ProjectCard {...project} />` 컴포넌트 |
| `visibleProjects.map(createProjectCard).join('')` | `visibleProjects.map((project) => <ProjectCard key={project.name} {...project} />)` |
| `escapeHtml`로 직접 이스케이프 | JSX가 글자를 자동으로 이스케이프 |
| `[newLog, ...stateLogs].slice(0, MAX_LOGS)` | 똑같이 원래 배열을 고치지 않고 새 배열을 만든다 |
| `position` (매 순간 바뀌는 해파리 위치) | `useRef`에 두는 값 |

지금은 "어떤 상태가 바뀌면 어디를 다시 그릴지"를 `renderers` 표에 직접 적었습니다. React는 이 일을 대신하고, 이전 화면과 비교해 **달라진 부분만** DOM에 반영합니다. 흐름은 같고, 손으로 하던 일이 줄어듭니다.

---

# 보너스 과제

## 보너스 1. 프로젝트 필터링

<p><img src="images/readme/bonus-filter.webp" alt="전체 저장소 20개에서 Python을 고르면 2개만 남는 화면" width="100%"></p>

**목표** — 언어 버튼을 누르면 그 언어로 만든 저장소만 보여 주기

**1단계. 버튼을 데이터에서 만들기.** 언어를 직접 적어 두면 새 언어로 저장소를 만들 때마다 코드를 고쳐야 합니다. 그래서 저장소 목록에서 언어를 뽑고, `Set`으로 중복을 없앴습니다.

```js
const languages = ['전체', ...new Set(getListedProjects().map(({ language }) => language))];
```

**2단계. 누르면 상태만 바꾸기.** 클릭하면 `selectedLanguage`에 고른 언어를 저장합니다.

**3단계. `filter()`로 남길 것 고르기.** "전체"이면 모두 통과시키고, 아니면 언어가 같은 것만 남깁니다.

```js
const visibleProjects = getListedProjects().filter(
  ({ language }) => selectedLanguage === '전체' || language === selectedLanguage,
);
```

**신경 쓴 점**

- 버튼을 누를 때마다 새로 만들면 키보드 포커스가 사라집니다. 그래서 버튼은 그대로 두고 선택 표시(`aria-pressed`)만 바꿉니다.
- 언어 정보가 없는 저장소(`null`)는 "기타"로 묶었습니다.
- 처음에는 대표 프로젝트만 보입니다. **[다른 저장소 더 보기]** 를 누르면 모든 언어 버튼이 나타납니다.

---

## 보너스 2. 타이핑 효과

<p align="center"><img src="images/readme/bonus-typing.gif" alt="제목 아래에 앙냥냥이 한 글자씩 나타나는 모습" width="760"></p>

**목표** — Hero의 제목 아래 문구 "앙냥냥"을 타자기처럼 한 글자씩 보여 주기

**1단계. 앞에서부터 잘라 보여 주기.** 글자를 하나씩 붙이는 대신, 완성된 문구를 1글자(앙), 2글자(앙냥), 3글자(앙냥냥)까지 잘라 보여 줍니다. 문구를 바꿔도 글자 수에 맞춰 알아서 동작합니다.

**2단계. 잠시 쉬고 반복하기.** `setTimeout`으로 0.11초 뒤에 자기 자신을 다시 부릅니다. 끝까지 쓰면 더 부르지 않고 멈춥니다.

```js
const typeNextLetter = () => {
  typedLength += 1;
  typingShown.textContent = fullText.slice(0, typedLength);

  if (typedLength < fullText.length) {
    setTimeout(typeNextLetter, 110);        // 아직 남았으면 0.11초 뒤에 한 글자 더
  } else {
    typing.classList.remove('is-typing');   // 다 썼으면 끝
  }
};
```

**3단계. 커서 깜빡이기.** 커서는 CSS의 `::after`와 `@keyframes blink`로 만들었습니다.

**신경 쓴 점**

- 글자가 늘어나며 아래 버튼이 밀리지 않도록, 완성된 문장을 투명하게 깔아 자리를 미리 잡았습니다.
- 스크린 리더는 한 글자씩이 아니라 완성된 문장을 읽습니다.
- 기기에서 "움직임 줄이기"를 켠 사람에게는 완성된 문장을 바로 보여 줍니다.

---

## 보너스 3. 시스템 다크 모드 감지

<p><img src="images/readme/bonus-theme.webp" alt="시스템이 라이트일 때 낮 하늘, 다크일 때 밤하늘로 시작하는 화면" width="100%"></p>

**목표** — 처음 온 사람에게 기기 설정과 같은 테마를 보여 주기

**1단계. 시스템 설정 물어보기.** `prefers-color-scheme`은 원래 CSS 미디어 쿼리입니다. JavaScript에서는 `matchMedia`로 같은 질문을 할 수 있습니다.

```js
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const getSystemTheme = () => (systemDarkQuery.matches ? 'dark' : 'light');
```

**2단계. 우선순위 정하기.** 직접 고른 테마가 있으면 그것을, 없으면 시스템 설정을 따릅니다.

```js
changeState('theme', readSavedTheme() ?? getSystemTheme(), 'load');
```

`??`는 왼쪽 값이 없을 때(`null`)만 오른쪽 값을 씁니다.

```mermaid
flowchart LR
  A["페이지 열기"] --> B{"직접 고른<br/>테마가 있나?"}
  B -->|"있다"| C["저장된 테마"]
  B -->|"없다"| D["시스템 설정"]
```

**3단계. 사이트를 보는 중에 설정이 바뀌어도 따라가기.**

```js
systemDarkQuery.addEventListener('change', handleSystemThemeChange);
```

**신경 쓴 점**

- **직접 고른 테마만** `localStorage`에 저장합니다. 시스템 설정까지 저장하면, 나중에 기기 설정을 바꿔도 따라가지 못합니다.
- 테마에 맞춰 하늘도 바뀝니다. 라이트는 낮, 다크는 별똥별이 떨어지는 밤입니다.

---

# 스스로 설명해 보기

코드를 이해했는지 확인하려고 만든 질문입니다. 먼저 답을 떠올린 뒤 펼쳐 보세요.

<details>
<summary><b>1. 필터를 눌렀을 때 왜 버튼을 새로 만들지 않고 <code>aria-pressed</code>만 바꿀까?</b></summary>
<br>

버튼을 새로 만들면 방금 누른 버튼이 사라지면서 키보드 포커스도 함께 사라집니다. 키보드로 쓰는 사람은 다시 처음부터 Tab을 눌러야 합니다. 표시만 바꾸면 포커스가 그대로 남습니다.

</details>

<details>
<summary><b>2. 카드의 등장 애니메이션은 왜 <code>init</code>이 아니라 <code>renderProjectCards</code>에서 등록할까?</b></summary>
<br>

`init`이 실행될 때는 API 응답이 오지 않아 카드가 아직 없습니다. 없는 요소는 관찰할 수 없으므로, 카드를 만든 직후에 등록합니다. 필터를 바꿔 카드가 새로 생길 때도 같은 이유로 다시 등록됩니다.

</details>

<details>
<summary><b>3. 폼에 입력한 이름과 이메일을 왜 <code>state</code>에 넣지 않았을까?</b></summary>
<br>

상태가 바뀌면 모두 상태 관찰 창에 기록되기 때문입니다. 입력값을 넣으면 개인정보가 화면에 그대로 드러납니다. 그래서 입력값은 검사할 때만 읽고, `state`에는 에러 문구만 둡니다.

</details>

<details>
<summary><b>4. <code>changeState</code>에서 값이 같으면 끝내는 줄을 지우면 어떻게 될까?</b></summary>
<br>

`scroll` 이벤트는 스크롤하는 동안 계속 일어납니다. 그 줄이 없으면 바뀐 것이 없는데도 그때마다 화면을 다시 그리고, 최근 5개만 남기는 상태 기록도 전부 스크롤로 채워집니다.

</details>

---

# 프로젝트 정보

## 나만의 특별한 요소

| 요소 | 사용 방법 |
|---|---|
| **상태 관찰** | ⌘ 버튼을 누르면 최근 상태 변화 5개가 보입니다. 폼에 입력한 개인정보는 기록하지 않습니다 |
| **명령어 창** | 같은 곳에서 `help`, `about`, `projects`, `contact`, `theme`을 입력합니다 |
| **살아 있는 하늘** | 하늘을 누르면 해파리가 헤엄쳐 오고, [장면 넘기기]로 낮, 노을, 밤을 바꿉니다 |

## 폴더 구조

```
codyssey_mission1-1/
├─ index.html          페이지 구조
├─ css/
│  └─ style.css        색상 변수, 배치, 반응형, 다크 모드
├─ js/
│  ├─ config.js        GitHub 아이디, 기준값
│  ├─ state.js         상태와 상태를 바꾸는 함수
│  ├─ jellyfish.js     하늘을 헤엄치는 해파리
│  ├─ render.js        상태를 화면에 옮기는 함수
│  ├─ api.js           GitHub 저장소 불러오기
│  ├─ form.js          문의 폼 검증
│  └─ main.js          이벤트 연결, 시작
└─ images/
```

## 기준값

| 기능 | 기준값 | 위치 |
|---|---|---|
| 맨 위로 버튼 표시 | 스크롤 300px 이상 | `js/config.js`의 `SCROLL_TOP_OFFSET` |
| 헤더 배경색 변경 | 스크롤 60px 이상 | `js/config.js`의 `HEADER_SOLID_OFFSET` |
| 스크롤 등장 애니메이션 | threshold 0.2 | `js/config.js`의 `REVEAL_THRESHOLD` |
| 화면 크기 구분 | 768px(태블릿), 1024px(데스크톱) | `css/style.css` |

## 사용 기술

HTML5 · CSS3 · JavaScript(ES6+) · Canvas · GitHub REST API · Google Fonts(고운바탕) · Font Awesome(로고 아이콘)

문의 폼은 입력 검증까지 동작하는 데모이며, 메시지가 실제로 전송되지는 않습니다.

<div align="center">
<br>

© 20261216 허은서 · [GitHub](https://github.com/030-4aud)

</div>