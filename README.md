# AnalogDesk

> iOS StandBy 감성의 아날로그 시계 + 캘린더 + 타이머 macOS 데스크톱 위젯  
> 넥스트플랫폼 구름 AI 어시스턴트 교육과정 Day 10 프로젝트

---

## 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 앱 이름 | AnalogDesk |
| 유형 | macOS 데스크톱 앱 (Electron 기반) |
| 창 크기 | 640 × 320 px (고정) |
| 컨셉 | iOS StandBy 스크린 감성 — 시계·타이머·캘린더를 하나의 위젯으로 |
| 대상 플랫폼 | macOS (Apple Silicon / Intel 범용 빌드) |

---

## 기술 스택

| 레이어 | 기술 | 버전 |
|--------|------|------|
| UI 프레임워크 | React | 19.x |
| 빌드 도구 | Vite | 8.x |
| 데스크톱 래퍼 | Electron | 42.x |
| 스타일링 | CSS Modules | — |
| 날짜 처리 | dayjs | 1.11.x |
| 패키징 | electron-builder | 26.x |
| 테스트/검증 | playwright-core | 1.61.x |

---

## 디렉터리 구조

```
goorm-260623-electron-timer/
├── electron/
│   ├── main.cjs          # Electron 메인 프로세스 (BrowserWindow, IPC)
│   ├── preload.cjs       # contextBridge (보안 IPC)
│   └── store.cjs         # electron-store 설정 관리
├── src/
│   ├── App.jsx
│   ├── components/
│   │   ├── Clock/        # 디지털 시계 (1초 갱신, 카드 앞면)
│   │   ├── Timer/        # 카운트다운 타이머 (카드 뒷면)
│   │   ├── Calendar/     # 월간 달력 (월/연도 네비게이션)
│   │   └── Widget/       # 2패널 레이아웃 + 카드 플립 제어
│   ├── hooks/
│   │   ├── useClock.js   # 1초 인터벌 타이머 훅
│   │   └── useTimer.js   # 카운트다운 타이머 훅
│   └── styles/
│       └── global.css    # 디자인 토큰 (CSS 변수, 다크 테마)
├── vite.config.js
├── package.json
└── electron-builder.config.cjs
```

---

## 주요 기능

### 시계 (Clock)
- HH:MM 대형 디스플레이, 1초 인터벌 갱신
- AM/PM 보조 표시
- 폰트: `-apple-system` (San Francisco, iOS 동일 폰트), `font-weight: 100` 울트라씬
- 방사형 그라디언트 + 노이즈 텍스처 배경

### 타이머 (Timer)
- 시계 패널 클릭 → 카드 플립 애니메이션(0.55s 3D rotateY)으로 전환
- 5분 / 10분 / 25분 프리셋 버튼
- 시작 ▶ / 일시정지 ⏸ / 리셋 ↺
- SVG 원형 진행 링 (남은 시간 시각화)
- **버튼 클릭 시 플립 차단**: `e.target.closest('button')` 검사로 외곽 영역 클릭만 플립

### 캘린더 (Calendar)
- 월간 그리드 (7열 × 5~6행), 오늘 날짜 빨간 원 강조
- `‹ / ›` 버튼으로 이전/다음 월 이동
- 연도 레이블 클릭 → 연도 선택 모드 전환 (`‹ 2026 ›`)
- 연도 선택 모드에서 연도 클릭 → 월 이동 모드 복귀

### Electron 창
- 640 × 320 고정 크기, `frame: false`, `transparent: true`
- `vibrancy: 'ultra-dark'` (macOS 블러 효과)
- `-webkit-app-region: drag` 드래그 이동, 트래픽 라이트 버튼(닫기/최소화)

---

## 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 (Vite + Electron 동시 실행)
npm run dev

# 프로덕션 빌드 (dist/ 생성)
npm run build

# macOS .dmg 패키징
npm run build:mac
```

> **주의:** VS Code / Claude Code 환경에서 개발 시 반드시 `ELECTRON_RUN_AS_NODE` 환경변수 해제 필요 (하단 빌드 오류 참조)

---

## 최근 변경 이력

### v0.1.1 — 창 항상 위에 표시 수정 (2026-06-23)

**증상**  
앱 실행 후 다른 창을 클릭하면 시계 위젯이 화면에서 사라지는 것처럼 보임.

**원인**  
`electron/main.cjs`의 `BrowserWindow` 옵션에서 `alwaysOnTop: false`로 설정되어, 포커스가 다른 앱으로 이동할 때 위젯 창이 다른 창 뒤로 밀려 숨겨짐.

**해결**  
`alwaysOnTop: false` → `alwaysOnTop: true` 로 변경. 데스크톱 위젯은 항상 최상단에 표시되어야 하므로 의도된 동작.

```js
// electron/main.cjs
win = new BrowserWindow({
  // ...
  alwaysOnTop: true,   // false → true
  // ...
})
```

---

### 알려진 미해결 이슈

- **일부 환경에서 창 콘텐츠가 부분적으로만 표시되는 문제**: 트래픽라이트 버튼(titleBar 영역)만 보이고 시계/캘린더 패널이 투명하게 보이는 현상이 일부 macOS 환경에서 발생 중. 원인 분석 및 수정 예정.

---

## 빌드 중 발생한 주요 오류 및 해결

### 오류 1 — `ELECTRON_RUN_AS_NODE=1` 환경변수 충돌

**증상**
```
TypeError: Cannot read properties of undefined (reading 'whenReady')
```
`app.whenReady()` 호출 시 `app`이 `undefined`로 평가됨.

**원인**  
VS Code / Claude Code IDE 확장이 내부적으로 `ELECTRON_RUN_AS_NODE=1`을 셸 환경에 설정한다. 이 플래그가 활성화되면 Electron 바이너리가 **Node.js 호환 모드**로 실행되어:
- `process.type`이 `'browser'`가 아닌 `undefined`
- `require('electron')`이 Electron API 객체 대신 **바이너리 경로 문자열** 반환
- 결과적으로 `{ app, BrowserWindow } = require('electron')` 구조분해 시 모두 `undefined`

```js
// 디버깅으로 확인된 실제 동작
const e = require('electron')
typeof e  // → 'string'
e         // → '/path/to/Electron.app/Contents/MacOS/Electron'
```

**해결**  
모든 Electron 실행 스크립트에 `env -u ELECTRON_RUN_AS_NODE` 추가:

```json
// package.json scripts
"dev": "concurrently \"vite\" \"env -u ELECTRON_RUN_AS_NODE cross-env NODE_ENV=development electron .\"",
"dev:electron": "env -u ELECTRON_RUN_AS_NODE cross-env NODE_ENV=development electron .",
"build:mac": "vite build && env -u ELECTRON_RUN_AS_NODE electron-builder --mac"
```

Playwright 드라이버에서는:
```js
const env = { ...process.env }
delete env.ELECTRON_RUN_AS_NODE   // unset 처리 후 launch
```

---

### 오류 2 — `package.json "type": "module"` vs Electron CommonJS 충돌

**증상**  
`electron/main.js`에서 `require()` 사용 시 ESM 환경 오류. 또는 반대로 `vite.config.js`의 `import` 구문이 CJS 환경에서 파싱 실패.

**원인**  
Vite + React 템플릿은 `"type": "module"` (ESM)을 기본으로 사용하지만, Electron 메인 프로세스는 `require()`를 사용하는 CommonJS 환경이다. 루트 `package.json`의 `type` 설정이 두 환경 모두에 영향을 줌.

**해결**  
파일 확장자로 모듈 시스템을 명시적으로 분리:

| 파일 | 확장자 | 모듈 방식 | 이유 |
|------|--------|-----------|------|
| `electron/main` | `.cjs` | CommonJS | Electron 메인 프로세스 |
| `electron/preload` | `.cjs` | CommonJS | contextBridge |
| `electron/store` | `.cjs` | CommonJS | electron-store |
| `electron-builder.config` | `.cjs` | CommonJS | `module.exports` 사용 |
| `vite.config.js` | `.js` | ESM | `"type":"module"` 하에서 ESM |
| `src/**` | `.jsx/.js` | ESM | React 컴포넌트 |

`package.json`은 `"type": "module"`을 유지하고, Electron 관련 파일만 `.cjs`로 명시.

---

### 오류 3 — Electron 바이너리 버전 혼동

**증상**  
`Electron.app/Contents/MacOS/Electron --version` 실행 시 `v24.16.0` 출력 → Electron 24로 오해.

**원인**  
macOS의 Electron 바이너리는 실제 앱 프레임워크를 동적으로 로드하는 **33KB 런처 스텁**이다. `--version`은 내부에 번들된 Node.js 버전(`v24.16.0`)을 출력한다. 실제 Electron 버전은 `dist/version` 파일 또는 `process.versions.electron`으로 확인해야 한다.

```bash
cat node_modules/electron/dist/version   # → 42.4.1
```

실제 Electron 프레임워크(~273MB)는 `Electron.app/Contents/Frameworks/Electron Framework.framework`에 위치.

---

## 디자인 토큰

```css
:root {
  --color-bg:      #0D0D0D;   /* 앱 배경 */
  --color-surface: #1A1A1A;   /* 위젯 패널 */
  --color-text:    #F5F5F5;   /* 주요 텍스트 */
  --color-accent:  #FF3B30;   /* 오늘 날짜 강조 (iOS 빨강) */
  --color-muted:   #6D6D6D;   /* 보조 텍스트 */
  --color-divider: #2C2C2C;   /* 구분선 */

  --font-clock: -apple-system, 'SF Pro Display', system-ui, sans-serif;
  --font-ui:    -apple-system, 'SF Pro Text', system-ui, sans-serif;

  --clock-size: 72px;
  --radius:     12px;
}
```

---

*AnalogDesk v0.1 — 넥스트플랫폼 구름 AI 어시스턴트 교육과정 Day 10*
