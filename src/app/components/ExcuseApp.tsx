"use client";

import { useState } from "react";
import StatementInput from "./StatementInput";
import ExcuseSheet from "./ExcuseSheet";
import CopyToast from "./CopyToast";
import { generateAll, type ExcuseSet, type Tone } from "@/lib/excuses";

type Issued = {
  recipient: string;
  tone: Tone;
  situation: string;
  excuses: ExcuseSet;
  serial: string;
};

export default function ExcuseApp() {
  const [recipient, setRecipient] = useState("");
  const [tone, setTone] = useState<Tone>("formal");
  const [situation, setSituation] = useState("");
  const [issued, setIssued] = useState<Issued | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const handleIssue = () => {
    const r = recipient.trim();
    const s = situation.trim();
    if (r.length < 1 || s.length < 2) return;
    setIssued({
      recipient: r,
      tone,
      situation: s,
      excuses: generateAll(tone),
      serial: makeSerial(),
    });
  };

  const handleReissue = () => {
    if (!issued) return;
    setIssued({
      ...issued,
      excuses: generateAll(issued.tone),
      serial: makeSerial(),
    });
  };

  const handleNew = () => {
    setIssued(null);
    setRecipient("");
    setSituation("");
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2000);
  };

  return (
    <>
      <StatementInput
        recipient={issued?.recipient ?? recipient}
        onRecipientChange={setRecipient}
        tone={issued?.tone ?? tone}
        onToneChange={setTone}
        situation={issued?.situation ?? situation}
        onSituationChange={setSituation}
        onSubmit={handleIssue}
        compact={!!issued}
        onEdit={handleNew}
      />
      {issued && (
        <ExcuseSheet
          serial={issued.serial}
          excuses={issued.excuses}
          recipient={issued.recipient}
          tone={issued.tone}
          situation={issued.situation}
          onReissue={handleReissue}
          onNew={handleNew}
          onCopy={(text) => {
            navigator.clipboard.writeText(text).catch(() => {});
            showToast("사본이 출력되었습니다");
          }}
        />
      )}
      <CopyToast message={toast} />
    </>
  );
}

function makeSerial(): string {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const rand = String(Math.floor(Math.random() * 9000) + 1000);
  return `No.${yyyy}${mm}${dd}-${rand}`;
}
