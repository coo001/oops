# Component Spec — Step 2.6

---

## C-1: PaperSheet (종이 카드 컨테이너)

모든 종이 컴포넌트의 베이스. 입력 양식, 변명 카드 모두 이걸 상속.

| 속성 | 값 |
|------|-----|
| background | `var(--color-paper)` |
| border | `1px dashed var(--paper-300)` |
| border-radius | `2px` |
| padding | `24px` (모바일) / `32px` (PC) |
| box-shadow | `var(--paper-shadow)` |
| transform | `rotate(var(--rand-rotate))` (인스턴스별 ±0.3°) |
| ::before (질감) | radial-gradient noise overlay 5% opacity |
| ::after (구겨짐) | bottom-right 코너 살짝 접힌 효과 (옵션) |

Props:
- `variant`: `"input"` | `"excuse"` | `"compact"` (수정 모드 축소)
- `level?`: 1~5 (excuse일 때만 — 도장 색상 결정)

---

## C-2: FormLabel (양식 라벨)

```
"사 유 진 술 :"
```

| 속성 | 값 |
|------|-----|
| font | `font-serif`, 700 |
| font-size | 17px |
| color | `var(--ink-500)` |
| letter-spacing | 0.4em (자간 강조) |
| margin-bottom | 12px |

라벨 텍스트는 글자 사이 공백을 넣어 도장처럼 보이게.

---

## C-3: StatementInput (사유 진술 입력)

| 속성 | 값 |
|------|-----|
| element | `<textarea>` |
| background | `var(--color-paper-input)` (#FAF3E2) |
| border | none, `border-bottom: 1px dashed var(--ink-300)` 줄 단위로 (multi-line ruler 느낌) |
| font-family | `font-serif` |
| font-size | 16px |
| line-height | 1.9 (점선 줄과 정렬) |
| min-height | 120px |
| max-length | 80자 |
| placeholder | "사유를 진술하여 주십시오. 예) 내일 동창회에 갈 수 없는 사정이…" |
| placeholder color | `var(--ink-100)` italic |

키보드 처리:
- `Enter` (PC) → 폼 submit
- `Shift+Enter` → 줄바꿈
- 모바일은 키보드 "확인" 또는 화면 발급 버튼

---

## C-4: IssueButton (발급 요청 버튼)

```
   ┌────────────────┐
   │  발급 요청  印  │
   └────────────────┘
```

| 속성 | 값 |
|------|-----|
| background | `var(--stamp-red-500)` |
| color | `var(--paper-50)` |
| font-family | `font-sans` (Pretendard Black) |
| font-weight | 900 |
| font-size | 18px |
| letter-spacing | 0.2em |
| padding | `16px 32px` |
| border-radius | 4px |
| box-shadow | `0 3px 0 var(--stamp-red-700)` (하단 입체) |
| transform | `rotate(-2deg)` (살짝 비뚤어진 도장 느낌) |
| min-height | 56px |

상태:
| 상태 | 변화 |
|------|------|
| hover (PC) | `rotate(0deg) scale(1.02)`, transition 200ms |
| active | `rotate(-2deg) scale(0.95)` + box-shadow `0 1px 0 var(--stamp-red-700)` |
| disabled | bg `var(--ink-100)`, transform none, cursor not-allowed |
| loading | 발급 모션 진행, 텍스트 "발급중…" |

---

## C-5: ExcuseCard (변명 카드)

PaperSheet의 excuse variant. 5장 모두 같은 구조, level prop으로 도장만 다름.

```
┌──────────────────────────────────┐
│ 第 N 號  · {등급명}         [도장]│  ← 헤더
├──────────────────────────────────┤
│                                  │
│ "변명 본문 1줄"                   │  ← 타자기 폰트
│ "변명 본문 2줄"                   │
│                                  │
├──────────────────────────────────┤
│  발급일: YYYY-MM-DD   [사본 출력]│  ← 푸터
└──────────────────────────────────┘
```

| 영역 | 속성 |
|------|------|
| 헤더 좌 | font-serif 14px, ink-300 — `第 N 號  · {등급명}` |
| 헤더 우 | LevelStamp (절대 위치, 우상단 살짝 비뚤게) |
| 본문 | `font-mono`, 16px, line-height 1.9, ink-500 |
| 본문 wrapping | 타자기 느낌으로 한 문장씩 따옴표 |
| 푸터 | 1px dashed paper-300 위 |
| 푸터 좌 | 발급일, font-serif 13px, ink-100 |
| 푸터 우 | "사본 출력" 버튼 (텍스트 버튼) |
| (P1) 우상단 | ★ ↻ 아이콘 버튼 |

---

## C-6: LevelStamp (등급 도장)

| Lv | 모양 | 텍스트 | 색 (배경/테두리/글자) | 회전 |
|----|------|--------|-----------------------|------|
| 1 | 원형 | "유효" | 투명 / `stamp-black` 2px / `stamp-black` | -8° |
| 2 | 사각 | "심사필" | 투명 / `stamp-black` 2px / `stamp-black` | 4° |
| 3 | 원형 | "긴급" | 투명 / `stamp-red-500` 3px / `stamp-red-500` | -6° |
| 4 | 8각형 (clip-path) | "특별발급" | 투명 / `stamp-red-500` 3px / `stamp-red-500` | 7° |
| 5 | 별 + 띠 (SVG) | "極秘" | `stamp-gold-500` / `stamp-gold-700` 2px / `paper-50` | -10° |

공통:
- `font-sans`, 900 weight
- `font-size`: 12px (유효/심사필) ~ 14px (極秘)
- `letter-spacing`: 0.1em
- `mix-blend-mode: multiply` (종이 위 잉크 번짐 효과)
- `opacity: 0.92` (잉크 농도)
- 살짝 흐릿한 가장자리 (filter blur 0.3px)

---

## C-7: CopyToast

```
   ┌──────────────────────────┐
   │  ✓  사본이 출력되었습니다  │
   └──────────────────────────┘
```

| 속성 | 값 |
|------|-----|
| position | fixed, bottom 32px, center |
| background | `var(--ink-500)` |
| color | `var(--paper-50)` |
| padding | `12px 20px` |
| border-radius | 4px |
| font | `font-serif`, 14px |
| duration | 2000ms (등장 200ms / 유지 1600ms / 사라짐 200ms) |

---

## C-8: ActionPair (재발급 / 신규 진술)

발급 후 푸터에 위치.

```
┌─────────────┐ ┌─────────────┐
│   재 발 급   │ │  신규 진술   │
└─────────────┘ └─────────────┘
```

| 속성 | 값 |
|------|-----|
| 레이아웃 | flex, gap 12px, 모바일 1:1 동일 폭 |
| 재발급 버튼 (메인) | C-4 IssueButton과 동일 스타일, 텍스트만 변경 |
| 신규 진술 버튼 (보조) | bg 투명, border 1px solid `ink-300`, color `ink-500` |

---

## C-9: HeaderMast (상단 헤더)

```
oops 公式
─ 공식 변명 발급 사무소 ─
발급번호 No.YYYYMMDD-####
```

| 영역 | 속성 |
|------|------|
| 로고 | `font-serif`, 800, 28px, `ink-900` — "oops" + 작게 "公式" |
| 부제 | `font-serif`, 400, 13px, `ink-300`, 양쪽 점선 ── |
| 시리얼 | `font-mono`, 11px, `ink-100` — 페이지 로드 시 생성 |

시리얼 형식: `No.YYYYMMDD-####` (#### = 0001~9999 랜덤, 발급마다 갱신)
