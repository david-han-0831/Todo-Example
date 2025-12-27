# Focus Task - Interactive Todo App

![Project Banner](public/vite.svg)

**Focus Task**는 단순한 할 일 관리 앱을 넘어, **몰입감 있는 사용자 경험(UX)**과 **아름다운 인터랙션**을 목표로 하는 React 프로젝트입니다.
기존의 딱딱한 투두 리스트에서 벗어나, 매끄러운 애니메이션과 세련된 글래스모피즘(Glassmorphism) 디자인을 통해 사용하는 즐거움을 제공합니다.

---

## ✨ 주요 기능 (Key Features)

*   **🎨 프리미엄 UI 디자인**
    *   깊이감 있는 다크 테마 & 네온 그라데이션
    *   배경의 은은항 움직임(Ambient Motion)과 글래스모피즘 패널
    *   정보의 가독성을 높인 타이포그래피 (Inter 폰트)

*   **✨ 매끄러운 인터랙션 (Interaction)**
    *   **Framer Motion** 기반의 자연스러운 전환 효과
    *   할 일 추가/삭제 시 부드러운 등장 및 퇴장 애니메이션
    *   버튼 호버 시 빛나는 **Shine Effect** 및 **Pulse Glow** 효과
    *   사용자 피드백을 위한 마이크로 인터랙션 (체크박스, 삭제 버튼)

*   **💾 데이터 영속성 (Persistence)**
    *   `LocalStorage`를 활용하여 새로고침 후에도 데이터 유지
    *   별도의 백엔드 설정 없이 즉시 사용 가능

*   **🇰🇷 완벽란 한글화**
    *   모든 UI 텍스트 및 날짜 포맷 한국어 최적화

---

## 🛠 기술 스택 (Tech Stack)

*   **Core**: React 18, Vite
*   **Styling**: Vanilla CSS (CSS Variables, Keyframes), Glassmorphism utilities
*   **Animation**: Framer Motion
*   **Icons**: Lucide React
*   **State Management**: React Hooks (useState, useEffect, Custom Hooks)

---

## 🚀 시작하기 (Getting Started)

이 프로젝트는 로컬 환경에서 바로 실행해볼 수 있습니다.

### 1. 설치 (Installation)

프로젝트를 클론하고 의존성을 설치합니다.

```bash
git clone https://github.com/your-username/focus-task.git
cd focus-task
npm install
```

### 2. 실행 (Run)

개발 서버를 실행합니다.

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 으로 접속하여 확인하세요.

### 3. 빌드 (Build)

프로젝트를 배포용으로 빌드합니다.

```bash
npm run build
```

---

## 📂 프로젝트 구조 (Structure)

```
src/
├── components/      # UI 컴포넌트 (Header, TaskInput, TaskList 등)
├── hooks/           # 커스텀 훅 (useTodos - 로직 분리)
├── styles/          # 전역 스타일 및 애니메이션 (index.css, App.css)
└── App.jsx          # 메인 애플리케이션 레이아웃
```

---

## 📝 라이선스 (License)

This project is open source and available under the [MIT License](LICENSE).
