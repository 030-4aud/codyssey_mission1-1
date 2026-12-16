# 허은서의 포트폴리오

외부 라이브러리 없이 HTML, CSS, JavaScript만으로 만든 반응형 자기소개 사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름이 코드와 화면에서 모두 보이도록 만드는 데 집중했습니다.

- 배포 URL: https://030-4aud.github.io/portfolio/ (GitHub Pages를 켠 뒤 열립니다)
- 저장소 URL: https://github.com/030-4aud/portfolio

## 스크린샷

> 지금 들어 있는 세 장은 배포 전에 찍은 임시 이미지입니다. 배포 후 다시 찍어 같은 이름으로 덮어쓰세요.

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshots/desktop.png) | ![모바일 화면](images/screenshots/mobile.png) | ![다크 모드 화면](images/screenshots/dark.png) |

## 사용 기술

- HTML5, CSS3(Flexbox, Grid, CSS 변수), JavaScript(ES6+), Canvas
- GitHub REST API, Intersection Observer, localStorage, sessionStorage
- Google Fonts: 고운바탕(Gowun Batang)
- Font Awesome: GitHub, Python 로고
- 개발 환경: VS Code + Live Server, 배포: GitHub Pages

## 디자인 콘셉트: 하늘을 헤엄치는 해파리

애니메이션 필름 한 컷을 펼쳐 놓은 화면입니다. 하늘 그림만 화려하게 두고 나머지는 얇은 선과 옅은 하늘색으로 조용하게 정리했습니다.
라이트 모드는 낮 하늘, 다크 모드는 별똥별이 떨어지는 밤하늘로 시작합니다.
하늘, 구름, 해파리 그림은 디자인 시안에서 분리해 다듬었습니다.

## 주요 기능

- 다크 모드: 저장된 사용자 선택 > 시스템 설정 순서로 적용
- 햄버거 메뉴, 부드러운 스크롤, 맨 위로 버튼, 스크롤 등장 애니메이션, 타이핑 효과
- GitHub 저장소 카드: 로딩, 성공, 에러, 빈 상태 표시와 언어별 필터
  - 저장소가 30개를 넘으므로 `per_page=100`으로 요청하고, 포크한 저장소는 제외
  - 처음에는 대표 저장소만 보여주고, [더 보기]를 누르면 전부 카드로 표시
  - 요청 횟수를 아끼려고 성공한 결과를 10분 동안 재사용
- 기술 목록의 JavaScript, Python을 누르면 그 언어로 만든 저장소로 이동
- 문의 폼: 필수값과 이메일 형식 검증. 현재는 실제로 전송되지 않는 데모

## 특별한 요소

1. **상태 관찰**: 오른쪽 위 ⌘ 버튼을 누르면 최근 상태 변화 5개가 보입니다. 가장 최근 것은 크게, 나머지 4개는 한 줄씩 나옵니다. 실제 상태 변경 함수 `changeState`가 남기는 기록이며, 폼에 입력한 값은 표시하지 않습니다.
2. **명령어 창**: 상태 관찰 옆에서 `help`, `about`, `projects`, `contact`, `theme`을 입력할 수 있습니다.
3. **살아 있는 하늘**: [장면 넘기기]를 누르면 필름이 옆으로 밀리며 낮, 노을, 밤이 바뀝니다. 하늘을 누르면 해파리가 그곳으로 헤엄쳐 가고, 물에 비친 모습도 함께 움직입니다.

## 기준값

| 기능 | 기준값 | 위치 |
|---|---|---|
| 맨 위로 버튼 표시 | 스크롤 300px 이상 | `js/config.js`의 `SCROLL_TOP_OFFSET` |
| 헤더 배경색 변경 | 스크롤 60px 이상 | `js/config.js`의 `HEADER_SOLID_OFFSET` |
| 스크롤 등장 애니메이션 | threshold 0.2 | `js/config.js`의 `REVEAL_THRESHOLD` |
| 브레이크포인트 | 768px(태블릿), 1024px(데스크톱) | `css/style.css` |

## 상태별 화면 확인

주소 뒤에 아래 값을 붙이면 API를 호출하지 않고 각 화면을 볼 수 있습니다.

- `?mock=loading`
- `?mock=error`
- `?mock=empty`

## 폴더 구조

```
portfolio/
├─ index.html
├─ README.md
├─ GUIDE.md            실행, 업로드, 배포, 스크린샷 안내
├─ LEARNING_NOTE.md    학습 노트
├─ CHECKLIST.md        요구사항 확인표
├─ .vscode/extensions.json   Live Server 추천 설정
├─ css/style.css
├─ js/
│  ├─ config.js        아이디, 기준값, 대표 저장소
│  ├─ state.js         상태, 상태 변경 함수, 변화 기록
│  ├─ jellyfish.js     하늘을 헤엄치는 해파리
│  ├─ render.js        상태를 화면에 옮기는 함수
│  ├─ api.js           GitHub 호출, 결과 재사용, mock
│  ├─ form.js          검증, 전송
│  └─ main.js          이벤트 연결, 시작
└─ images/
   ├─ scene-day.webp, scene-dusk.webp, scene-night.webp   하늘 세 장면
   ├─ jellyfish.webp            헤엄치는 해파리
   ├─ jellyfish-line.webp, cloud-*.webp   선화 장식
   ├─ profile.svg               프로필 사진 자리
   ├─ favicon.png
   └─ screenshots/
```