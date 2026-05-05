import ExcuseCard from "./ExcuseCard";
import { TONE_LABELS, type ExcuseSet, type Level, type Tone } from "@/lib/excuses";

const LEVELS: Level[] = [1, 2, 3, 4, 5];

type Props = {
  serial: string;
  excuses: ExcuseSet;
  recipient: string;
  tone: Tone;
  situation: string;
  onReissue: () => void;
  onNew: () => void;
  onCopy: (text: string) => void;
};

export default function ExcuseSheet({
  serial,
  excuses,
  recipient,
  tone,
  situation,
  onReissue,
  onNew,
  onCopy,
}: Props) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <section className="mt-6">
      <div className="mb-3 text-center font-serif text-xs tracking-[0.4em] text-ink-300">
        ─ ─ ─ 절 취 선 ─ ─ ─
      </div>

      <div className="mb-5 px-2 text-center font-serif text-sm leading-relaxed text-ink-300">
        <span className="text-ink-100">수신:</span>{" "}
        <span className="font-bold text-ink-500">{recipient}</span>
        <span className="ml-1 text-ink-100">({TONE_LABELS[tone]})</span>
        <span className="mx-2 text-ink-100">·</span>
        <span className="text-ink-100">사유:</span>{" "}
        <span className="text-ink-500">&ldquo;{situation}&rdquo;</span>
      </div>

      <div className="space-y-4">
        {LEVELS.map((lv, idx) => (
          <ExcuseCard
            key={`${serial}-${lv}`}
            level={lv}
            text={excuses[lv]}
            serial={serial}
            date={today}
            onCopy={() => onCopy(excuses[lv])}
            delayMs={idx * 100}
          />
        ))}
      </div>

      <div className="mt-7 flex gap-3">
        <button
          type="button"
          onClick={onReissue}
          className="flex-1 -rotate-1 font-sans text-base font-black tracking-[0.2em] bg-stamp-red text-paper-50 py-4 shadow-[0_3px_0_var(--color-stamp-red-dark)] transition hover:rotate-0 active:translate-y-[2px] active:shadow-[0_1px_0_var(--color-stamp-red-dark)]"
          style={{ borderRadius: 4 }}
        >
          재 발 급
        </button>
        <button
          type="button"
          onClick={onNew}
          className="flex-1 font-serif text-base text-ink-500 border border-solid border-ink-300 bg-paper-50 py-4 transition hover:bg-paper-100"
          style={{ borderRadius: 4 }}
        >
          신규 진술
        </button>
      </div>
    </section>
  );
}
