# 🎬 AI 영상 스크립트 생성기

AI 기반 영상 스크립트 자동 생성 웹 애플리케이션입니다. Gemini API를 활용하여 유튜브, 틱톡, 인스타 릴스 등 다양한 플랫폼에 최적화된 고품질 스크립트를 즉시 생성합니다.

## ✨ 주요 기능

- ⚡ **즉시 생성**: 몇 초만에 프로페셔널한 스크립트 완성
- 🎯 **플랫폼 최적화**: 유튜브, 틱톡, 인스타 각 플랫폼에 맞춤
- 💎 **고품질 콘텐츠**: 후킹, 구조, SEO 모두 고려한 스크립트
- 🚀 **수익화 지원**: 조회수와 참여율을 높이는 전략 포함

## 🛠️ 기술 스택

- **Frontend**: Vite + React
- **AI**: Google Gemini 2.0 Flash API
- **Styling**: Vanilla CSS (프리미엄 디자인 시스템)

## 📦 설치 방법

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
`.env.example` 파일을 복사하여 `.env` 파일을 생성하고 Gemini API 키를 입력합니다:

```bash
cp .env.example .env
```

`.env` 파일을 열어 다음과 같이 API 키를 입력합니다:
```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

**Gemini API 키 발급 방법**:
1. [Google AI Studio](https://aistudio.google.com/apikey) 접속
2. Google 계정으로 로그인
3. "Get API Key" 버튼 클릭
4. 발급받은 키를 `.env` 파일에 입력

### 3. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

## 🚀 사용 방법

1. **영상 유형 선택**: 유튜브 롱폼, 쇼츠, 틱톡, 광고 등 선택
2. **주제 입력**: 영상의 주제를 구체적으로 입력
3. **타겟 시청자**: 주요 타겟 시청자 설정
4. **톤앤매너**: 전문적, 친근한, 열정적 등 선택
5. **예상 길이**: 영상의 예상 길이 설정
6. **생성 버튼 클릭**: AI가 즉시 스크립트 생성
7. **복사 및 활용**: 생성된 스크립트 복사 후 영상 제작

## 💼 비즈니스 활용

### 수익화 전략
- **프리랜서 서비스**: 크몽, 업워크에서 스크립트 제작 대행 (건당 3-15만원)
- **월정액 패키지**: 월 30-100만원에 정기 스크립트 제공
- **풀 서비스**: 스크립트 + 썸네일 + 구성안 패키지

### 타겟 고객
- 유튜버 / 크리에이터
- 마케팅 대행사
- 브랜드 / 기업 마케팅팀
- 교육 콘텐츠 제작자

## 📁 프로젝트 구조

```
ai_script_generator/
├── src/
│   ├── components/
│   │   ├── Header.jsx         # 헤더 컴포넌트
│   │   ├── ScriptForm.jsx     # 스크립트 입력 폼
│   │   ├── ScriptResult.jsx   # 결과 표시
│   │   └── Features.jsx       # 기능 소개
│   ├── App.jsx                # 메인 앱 (Gemini API 연동)
│   ├── main.jsx               # 진입점
│   └── index.css              # 디자인 시스템
├── .env.example               # 환경 변수 템플릿
├── package.json
└── README.md
```

## 🎨 디자인 특징

- **프리미엄 그라데이션**: 모던하고 세련된 UI
- **다크 모드**: 눈의 피로를 줄이는 다크 테마
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원
- **부드러운 애니메이션**: 호버 효과 및 트랜지션

## 🔧 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

---

**Made with ❤️ and AI**
