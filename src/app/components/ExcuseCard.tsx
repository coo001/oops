import { useMemo } from "react";
import LevelStamp from "./LevelStamp";
import { LEVEL_NAMES, type Level } from "@/lib/excuses";

type Props = {
  level: Level;
  text: string;
  serial: string;
  date: string;
  onCopy: () => void;
  delayMs: number;
};

const LEVEL_NUMERAL: Record<Level, string> = {
  1: "壹",
  2: "貳",
  3: "參",
  4: "肆",
  5: "伍",
};

export default function ExcuseCard({ level, text, serial, date, onCopy, delayMs }: Props) {
  const cardKey = `${serial}-${level}`;

  // Card remounts when serial changes (parent passes key={cardKey}), so empty deps gives fresh values per issue.
  const rotate = useMemo(() => randInRange(-0.4, 0.4), []);
  const stampRotate = useMemo(() => `${randInRange(-8, 8)}deg`, []);

  return (
    <article
      key={cardKey}
      className="animate-paper-rise relative border border-dashed border-paper-300 bg-paper-100 px-5 py-5 shadow-paper md:px-7 md:py-7"
      style={{
        borderRadius: 2,
        ["--rand-rotate" as string]: `${rotate}deg`,
        animationDelay: `${delayMs}ms`,
      } as React.CSSProperties}
    >
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="font-serif">
          <div className="text-base text-ink-500">
            第 {LEVEL_NUMERAL[level]} 號 <span className="text-ink-300">·</span> {LEVEL_NAMES[level]}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-ink-100">{serial}</div>
        </div>
        <LevelStamp level={level} rotate={stampRotate} animate />
      </header>

      <p className="my-5 whitespace-pre-wrap font-mono text-[15px] leading-[1.95] text-ink-500">
        {text}
      </p>

      <footer className="mt-4 flex items-center justify-between border-t border-dashed border-paper-300 pt-3">
        <span className="font-serif text-xs text-ink-100">발급일: {date}</span>
        <button
          type="button"
          onClick={onCopy}
          className="font-serif text-sm text-ink-500 transition hover:underline active:scale-95"
        >
          [사본 출력]
        </button>
      </footer>
    </article>
  );
}

function randInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}
