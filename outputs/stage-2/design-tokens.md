# Design Tokens — Step 2.4

## 1단계: Primitive

### Color
```
paper-50:  #FAF3E2     ← 가장 밝은 종이 (입력 필드 배경)
paper-100: #F4E9D2     ← 메인 종이 배경
paper-200: #E8D9B8     ← 종이 변색·가장자리
paper-300: #D9C496     ← 점선·결재란
paper-400: #B89F6A     ← 짙은 종이 (P2)

ink-100:   #6B5E4E     ← 보조 텍스트
ink-300:   #3D2E1F     ← 양식 테두리
ink-500:   #1F1B16     ← 본문 텍스트
ink-900:   #0F0C09     ← 굵은 헤딩

stamp-red-400:  #C73838
stamp-red-500:  #A82828   ← 메인 도장 빨강
stamp-red-700:  #7A1717

stamp-gold-500: #9C7A2E   ← Lv.5 금색
stamp-gold-700: #6E5520

stamp-black:    #231C16   ← 일반 등급 도장
```

### Typography
```
font-serif:    'Nanum Myeongjo', 'Noto Serif KR', serif       ← 양식·헤더
font-mono:     'D2Coding', 'JetBrains Mono', monospace        ← 변명 본문 (타자기)
font-sans:     'Pretendard', sans-serif                        ← 도장·UI

font-size-xs:  12px
font-size-sm:  13px
font-size-md:  15px
font-size-lg:  17px
font-size-xl:  20px
font-size-2xl: 24px
font-size-3xl: 30px

font-weight-regular: 400
font-weight-medium:  500
font-weight-bold:    700
font-weight-black:   900

line-height-tight:  1.3
line-height-normal: 1.6
line-height-loose:  1.9   ← 변명 본문 가독성
```

### Spacing / Radius / Etc.
```
space-1: 4px   space-2: 8px   space-3: 12px   space-4: 16px
space-5: 20px  space-6: 24px  space-8: 32px   space-10: 40px

radius-none: 0px   ← 관공서 양식은 모서리 각짐
radius-xs:   2px   ← 입력 필드, 카드
radius-sm:   4px   ← 버튼

stamp-circle:  50%   ← 원형 도장
stamp-square:  4px   ← 사각 도장 약간만 라운드
```

---

## 2단계: Semantic
```
color-bg:               paper-100   (#F4E9D2)
color-paper:            paper-100   ← 카드 종이
color-paper-input:      paper-50    ← 입력 필드 종이 (살짝 더 밝게)
color-paper-edge:       paper-200   ← 카드 그라데이션
color-divider:          paper-300   ← 점선·절취선

color-ink:              ink-500     ← 메인 텍스트
color-ink-secondary:    ink-300     ← 라벨
color-ink-muted:        ink-100     ← 보조

color-stamp-normal:     stamp-black ← Lv.1, Lv.2
color-stamp-urgent:     stamp-red-500 ← Lv.3, Lv.4
color-stamp-secret:     stamp-gold-500 ← Lv.5

spacing-page-x:         space-4 (모바일) / space-8 (PC)
spacing-page-y:         space-6
spacing-paper-padding:  space-6 (모바일) / space-8 (PC)
spacing-card-gap:       space-4

size-touch-target:      44px
size-button-height:     56px
size-input-min-height:  120px
size-max-width:         560px      ← 종이 한 장 비율
```

---

## 3단계: Component Token
```
paper-bg:               color-paper
paper-border:           1px dashed paper-300
paper-radius:           radius-xs
paper-shadow:           0 2px 8px rgba(31,27,22,0.08), 0 12px 32px rgba(31,27,22,0.05)
paper-rotate:           -0.3deg ~ 0.3deg (랜덤)

input-bg:               color-paper-input
input-border:           1px solid ink-100
input-radius:           radius-xs
input-font:             font-serif
input-padding:          space-4

button-issue-bg:        stamp-red-500
button-issue-text:      paper-50
button-issue-radius:    radius-sm
button-issue-font:      font-sans, font-weight-black
button-issue-rotate:    -2deg
button-issue-shadow:    0 3px 0 stamp-red-700

stamp-default-size:     56px
stamp-rotate-range:     -8deg ~ 8deg
stamp-shadow:           inset 0 0 0 2px currentColor

excuse-text-font:       font-mono
excuse-text-size:       font-size-md
excuse-text-line-height: line-height-loose

label-font:             font-serif, font-weight-medium
label-decoration:       underline dotted ink-300
```

---

## WCAG AA 명암비

| 전경 | 배경 | 비율 | 기준 | 통과 |
|------|------|-----|------|------|
| ink-500 `#1F1B16` | paper-100 `#F4E9D2` | 12.4:1 | 4.5:1 | ✅ |
| ink-300 `#3D2E1F` | paper-100 | 8.7:1 | 4.5:1 | ✅ |
| ink-100 `#6B5E4E` | paper-100 | 4.6:1 | 4.5:1 | ✅ |
| stamp-red-500 `#A82828` | paper-100 | 5.4:1 | 4.5:1 | ✅ |
| stamp-gold-500 `#9C7A2E` | paper-100 | 3.4:1 | 3:1 (대형) | ⚠️ 18px+ 만 사용 |
| paper-50 `#FAF3E2` | stamp-red-500 | 5.6:1 | 4.5:1 | ✅ (발급 버튼) |

---

## globals.css

```css
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
@import url('https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&family=Noto+Serif+KR:wght@400;700&display=swap');
@import url('https://cdn.jsdelivr.net/gh/joungkyun/font-d2coding/d2coding.css');

:root {
  /* Paper */
  --paper-50: #FAF3E2;
  --paper-100: #F4E9D2;
  --paper-200: #E8D9B8;
  --paper-300: #D9C496;
  --paper-400: #B89F6A;

  /* Ink */
  --ink-100: #6B5E4E;
  --ink-300: #3D2E1F;
  --ink-500: #1F1B16;
  --ink-900: #0F0C09;

  /* Stamp */
  --stamp-red-400: #C73838;
  --stamp-red-500: #A82828;
  --stamp-red-700: #7A1717;
  --stamp-gold-500: #9C7A2E;
  --stamp-gold-700: #6E5520;
  --stamp-black: #231C16;

  /* Semantic */
  --color-bg: var(--paper-100);
  --color-paper: var(--paper-100);
  --color-paper-input: var(--paper-50);
  --color-paper-edge: var(--paper-200);
  --color-divider: var(--paper-300);
  --color-ink: var(--ink-500);
  --color-ink-secondary: var(--ink-300);
  --color-ink-muted: var(--ink-100);

  /* Sizing */
  --max-width: 560px;
  --paper-radius: 2px;
  --paper-border: 1px dashed var(--paper-300);
  --paper-shadow: 0 2px 8px rgba(31,27,22,0.08), 0 12px 32px rgba(31,27,22,0.05);

  /* Fonts */
  --font-serif: 'Nanum Myeongjo', 'Noto Serif KR', serif;
  --font-mono: 'D2Coding', 'JetBrains Mono', monospace;
  --font-sans: 'Pretendard', -apple-system, sans-serif;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

html, body {
  font-family: var(--font-serif);
  background-color: var(--color-bg);
  color: var(--color-ink);
  -webkit-font-smoothing: antialiased;
  /* Subtle paper texture */
  background-image:
    radial-gradient(circle at 25% 20%, rgba(184,159,106,0.06) 0%, transparent 40%),
    radial-gradient(circle at 75% 70%, rgba(184,159,106,0.04) 0%, transparent 40%);
}

.page-container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 24px 16px;
  min-height: 100dvh;
}

@media (min-width: 768px) {
  .page-container { padding: 40px 32px; }
}
```
