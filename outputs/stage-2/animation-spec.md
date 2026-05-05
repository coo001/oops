# Animation Spec — Step 2.7

핵심 원칙: **"진짜 발급되는 듯한 즉시감"**. 0.7초 안에 발급 완료. 모션은 짧고 단호.

---

## A-1: 발급 모션 (Issue Sequence)

사용자가 [발급 요청] 클릭 → 5장 변명서가 도장 찍히며 등장.

### 타임라인

```
0.00s ─ [발급 요청] 버튼 눌림
        ↳ scale(1) → scale(0.95)         (50ms, ease-out)
        ↳ 도장 잉크 사운드(옵션)

0.05s ─ 버튼 텍스트 "발급중…"
        ↳ 버튼 disabled

0.10s ─ 입력 영역이 compact 모드로 축소
        ↳ height: auto → 64px            (200ms, ease-in-out)
        ↳ 점선 절취선 등장 (opacity 0→1)  (200ms)

0.30s ─ Lv.1 카드 등장 (StampDown)
0.40s ─ Lv.2 카드 등장
0.50s ─ Lv.3 카드 등장
0.60s ─ Lv.4 카드 등장
0.70s ─ Lv.5 카드 등장 (금색 도장 약간 더 길게)

0.85s ─ 종이 살짝 흔들림 (전체 영역)
        ↳ rotate(0) → rotate(-0.5deg) → rotate(0.3deg) → rotate(0)
        ↳ 400ms total
        ↳ "방금 도장 찍힌 종이가 책상에 놓이는" 느낌

0.90s ─ 액션 페어 (재발급/신규 진술) 등장
        ↳ opacity 0→1, translateY(8px)→0  (200ms)
```

---

## A-2: StampDown (도장 찍힘 — 핵심 모션)

각 카드 등장 시 사용. `keyframes`로 정의.

```css
@keyframes stamp-down {
  0% {
    opacity: 0;
    transform: scale(1.6) rotate(var(--stamp-rotate));
    filter: blur(2px);
  }
  60% {
    opacity: 1;
    transform: scale(0.92) rotate(var(--stamp-rotate));
    filter: blur(0);
  }
  100% {
    opacity: 0.92;
    transform: scale(1) rotate(var(--stamp-rotate));
  }
}

.excuse-card {
  animation: card-rise 200ms ease-out forwards;
}
.excuse-card .level-stamp {
  animation: stamp-down 220ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  animation-delay: 80ms; /* 카드 등장 후 도장 찍힘 */
}

@keyframes card-rise {
  from {
    opacity: 0;
    transform: translateY(12px) rotate(var(--rand-rotate));
  }
  to {
    opacity: 1;
    transform: translateY(0) rotate(var(--rand-rotate));
  }
}
```

도장 회전(`--stamp-rotate`)은 카드별로 -8° ~ +8° 사이 랜덤으로 inline style 부여.
종이 회전(`--rand-rotate`)은 -0.4° ~ 0.4° 랜덤.

---

## A-3: 재발급 모션 (Re-issue)

기존 5장 사라지고 새 5장 등장.

```
0.00s ─ [재발급] 클릭
0.00s ~ 0.20s ─ 5장 동시에 fade-out + translateY 4px
0.20s ─ A-2 시퀀스 다시 실행 (Lv.1부터 100ms 간격)
```

오디오 옵션: 종이 넘기는 짧은 소리 (mute by default).

---

## A-4: 단일 재추첨 (Single Re-stamp, P1)

해당 카드만 갱신. 다른 카드 영향 없음.

```
0.00s ─ [↻] 클릭
0.05s ─ 카드 본문(텍스트 + 도장) opacity 1→0     (150ms)
0.20s ─ 새 변명 텍스트 + 새 도장 stamp-down       (220ms)
```

---

## A-5: 사본 출력 / 토스트

```
0.00s ─ [사본 출력] 클릭
        ↳ 카드 jiggle: rotate(-1°) → rotate(1°) → rotate(0)  (200ms)
0.10s ─ 토스트 등장
        ↳ translateY(20px) + opacity 0 → translateY(0) + opacity 1 (200ms ease-out)
1.70s ─ 토스트 유지 종료
1.90s ─ 토스트 사라짐 (200ms ease-in)
```

---

## A-6: 입력 textarea hover/focus

| 상태 | 변화 |
|------|------|
| focus | border-bottom 점선 → 실선 (200ms) + 배경 paper-50 → 더 밝게 (#FBF6E8) |
| typing | 점선 줄 한 줄씩 살짝 진해지는 효과 (옵션, 약하게) |

---

## A-7: 입력 영역 [수정 ✎]

```
compact 입력 영역 클릭 → 펼치기
0.00s ─ height 64px → auto                         (200ms ease-in-out)
0.10s ─ textarea fade-in (opacity 0 → 1)            (150ms)
0.10s ─ 5장 변명 카드 + 절취선 fade-out + collapse  (200ms)
       ↳ 다음 발급까지 사라진 상태 유지
```

---

## A-8: 호버 효과 (PC만)

| 요소 | 호버 변화 |
|------|----------|
| 변명 카드 | `translateY(-2px)` + box-shadow 약간 강해짐 (200ms) |
| 발급 버튼 | C-4에 명시 (rotate 0 + scale 1.02) |
| 사본 출력 텍스트 버튼 | underline 등장 |

---

## 성능 / 접근성

- 모든 transform 기반 모션은 GPU 가속 (`will-change: transform, opacity`)
- `prefers-reduced-motion: reduce` 미디어쿼리에서:
  - StampDown 비활성화, opacity 0→1만 100ms
  - 카드 흔들림 / 입력 영역 흔들림 모두 비활성화
  - jiggle 비활성화
- 카드 등장 staggered delay는 prefers-reduced-motion에서 50ms로 단축
