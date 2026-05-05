import type { ChangeEvent, KeyboardEvent } from "react";
import { TONES, TONE_LABELS, TONE_PREVIEW, type Tone } from "@/lib/excuses";

type Props = {
  recipient: string;
  onRecipientChange: (v: string) => void;
  tone: Tone;
  onToneChange: (t: Tone) => void;
  situation: string;
  onSituationChange: (v: string) => void;
  onSubmit: () => void;
  compact: boolean;
  onEdit: () => void;
};

export default function StatementInput({
  recipient,
  onRecipientChange,
  tone,
  onToneChange,
  situation,
  onSituationChange,
  onSubmit,
  compact,
  onEdit,
}: Props) {
  const handleSubmitKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={onEdit}
        className="block w-full border border-dashed border-paper-300 bg-paper-50 px-5 py-3 text-left font-serif text-sm shadow-paper transition hover:bg-paper-100"
        style={{ borderRadius: 2 }}
      >
        <span className="text-ink-100">수신:</span>{" "}
        <span className="font-bold text-ink-500">{recipient}</span>
        <span className="ml-1 text-ink-100">({TONE_LABELS[tone]})</span>
        <span className="mx-2 text-ink-100">·</span>
        <span className="text-ink-100">사유:</span>{" "}
        <span className="text-ink-500">&ldquo;{situation}&rdquo;</span>
        <span className="float-right text-ink-100">수정 ✎</span>
      </button>
    );
  }

  const isValid = recipient.trim().length >= 1 && situation.trim().length >= 2;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <section
      className="border border-dashed border-paper-300 bg-paper-100 px-6 py-7 shadow-paper md:px-8 md:py-9"
      style={{ borderRadius: 2 }}
    >
      <div className="mb-5 text-center font-serif text-sm font-medium tracking-wider text-ink-300">
        ··· 발급 신청서 ···
      </div>

      <label className="block">
        <span className="block font-serif text-base font-bold tracking-[0.4em] text-ink-500">
          수 신 자 :
        </span>
        <input
          type="text"
          value={recipient}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onRecipientChange(e.target.value)}
          maxLength={20}
          placeholder="예) 여친, 사장님, 시어머니, 동아리장"
          className="mt-3 block w-full border-none bg-paper-50 px-4 py-3 font-serif text-base text-ink-500 outline-none placeholder:italic placeholder:text-ink-100 focus:bg-[#FBF6E8]"
          style={{ borderRadius: 2 }}
        />
      </label>

      <fieldset className="mt-5">
        <legend className="font-serif text-base font-bold tracking-[0.4em] text-ink-500">
          톤 :
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TONES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onToneChange(t)}
              aria-pressed={tone === t}
              className={
                tone === t
                  ? "px-4 py-1.5 font-serif text-sm bg-stamp-red text-paper-50 transition shadow-[0_2px_0_var(--color-stamp-red-dark)]"
                  : "px-4 py-1.5 font-serif text-sm bg-paper-50 text-ink-500 border border-solid border-ink-300 transition hover:bg-paper-100"
              }
              style={{ borderRadius: 999 }}
            >
              {TONE_LABELS[t]}
            </button>
          ))}
        </div>
        <div className="mt-2 font-mono text-xs italic text-ink-300">
          예시: &ldquo;{TONE_PREVIEW[tone]}&rdquo;
        </div>
      </fieldset>

      <label className="mt-5 block">
        <span className="block font-serif text-base font-bold tracking-[0.4em] text-ink-500">
          사 유 진 술 :
        </span>
        <textarea
          value={situation}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onSituationChange(e.target.value)}
          onKeyDown={handleSubmitKey}
          maxLength={80}
          rows={4}
          placeholder="사유를 진술하여 주십시오. 예) 회식 끝나고 집에 늦게 도착함"
          className="mt-3 block w-full resize-none border-none bg-paper-50 px-4 py-3 font-serif text-base leading-[1.9] text-ink-500 outline-none placeholder:italic placeholder:text-ink-100 focus:bg-[#FBF6E8]"
          style={{
            borderRadius: 2,
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0 calc(1.9em - 1px), rgba(61,46,31,0.18) calc(1.9em - 1px) 1.9em)",
          }}
        />
      </label>

      <div className="mt-4 font-serif text-xs text-ink-100">
        발 급 일 : {today}
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={onSubmit}
          disabled={!isValid}
          className={
            isValid
              ? "font-sans text-base font-black tracking-[0.2em] -rotate-2 bg-stamp-red text-paper-50 px-8 py-4 transition hover:rotate-0 hover:scale-[1.02] active:translate-y-[2px] active:shadow-[0_1px_0_var(--color-stamp-red-dark)] shadow-[0_3px_0_var(--color-stamp-red-dark)]"
              : "font-sans text-base font-black tracking-[0.2em] bg-ink-100 text-paper-200 px-8 py-4 cursor-not-allowed"
          }
          style={{ borderRadius: 4 }}
        >
          발급 요청 印
        </button>
      </div>
    </section>
  );
}
