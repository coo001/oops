<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## oops — 프로젝트 규칙

**컨셉**: 정부 발급 변명서 패러디. 진지한 양식 + 5단계 헛소리 변명.

### 코드 컨벤션
- `src/app/components/` — 모든 UI 컴포넌트 (대문자 PascalCase)
- `src/lib/` — 순수 로직 (변명 풀, 생성기 등)
- 클라이언트 컴포넌트는 파일 첫 줄 `'use client'`. 자식 컴포넌트는 client tree 안이면 마커 불필요
- 상태 관리는 `useState`만. Redux/Zustand 도입 금지 (단순 페이지)
- 변명 데이터는 `src/lib/excuses.ts`의 PREFIX/BODIES/CLOSINGS 풀에 추가하면 즉시 반영

### 디자인 토큰 (단일 소스)
- 모든 색·폰트·그림자는 `src/app/globals.css`의 `@theme` 블록에 정의
- 컴포넌트는 Tailwind 유틸리티 우선 (`bg-paper-100`, `font-serif`, `text-ink-500`)
- 인라인 `style`은 동적 값(랜덤 회전, 애니메이션 변수)에만 사용
- 디자인 토큰 추가 시 `outputs/stage-2/design-tokens.md`도 함께 갱신

### 스펙 문서 동기화
변경 시 코드와 함께 갱신:
- `outputs/stage-1/prd.md` — 기능 명세
- `outputs/stage-2/component-spec-both.md` — 컴포넌트 스펙
- `outputs/stage-2/animation-spec.md` — 애니메이션 스펙
- `outputs/stage-2/wireframes-both.md` — 와이어프레임

### 검증 루프
- 코드 변경 시 `npm run dev`로 브라우저에서 직접 확인
- TypeScript/ESLint 통과 확인 (`npm run lint`)

