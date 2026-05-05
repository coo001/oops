import type { CSSProperties } from "react";
import type { Level } from "@/lib/excuses";

type Shape = "circle" | "square" | "octagon" | "gold-circle";

type StampConfig = {
  text: string;
  shape: Shape;
  size: number;
  borderWidth: number;
  fontSize: number;
  letterSpacing: string;
};

const CONFIG: Record<Level, StampConfig> = {
  1: { text: "유효",     shape: "circle",      size: 60, borderWidth: 2, fontSize: 14, letterSpacing: "0.1em" },
  2: { text: "심사필",   shape: "square",      size: 60, borderWidth: 2, fontSize: 13, letterSpacing: "0.05em" },
  3: { text: "긴급",     shape: "circle",      size: 60, borderWidth: 3, fontSize: 14, letterSpacing: "0.1em" },
  4: { text: "특별발급", shape: "octagon",     size: 64, borderWidth: 3, fontSize: 11, letterSpacing: "0" },
  5: { text: "極秘",     shape: "gold-circle", size: 64, borderWidth: 3, fontSize: 18, letterSpacing: "0.05em" },
};

type Props = {
  level: Level;
  rotate?: string;
  animate?: boolean;
};

export default function LevelStamp({ level, rotate = "0deg", animate = false }: Props) {
  const c = CONFIG[level];

  let colorClass: string;
  let bgClass = "";
  let textColorOverride: string | undefined;

  if (level === 5) {
    bgClass = "bg-stamp-gold";
    textColorOverride = "var(--color-paper-50)";
    colorClass = "text-stamp-gold-dark";
  } else if (level === 3 || level === 4) {
    colorClass = "text-stamp-red";
  } else {
    colorClass = "text-stamp-black";
  }

  const baseStyle: CSSProperties = {
    width: c.size,
    height: c.size,
    fontSize: c.fontSize,
    letterSpacing: c.letterSpacing,
    "--stamp-rotate": rotate,
    transform: animate ? undefined : `rotate(${rotate})`,
    mixBlendMode: "multiply",
    opacity: animate ? undefined : 0.92,
    color: textColorOverride,
  } as CSSProperties;

  if (c.shape === "circle") {
    baseStyle.borderRadius = "50%";
    baseStyle.border = `${c.borderWidth}px solid currentColor`;
  } else if (c.shape === "square") {
    baseStyle.borderRadius = "4px";
    baseStyle.border = `${c.borderWidth}px solid currentColor`;
  } else if (c.shape === "octagon") {
    baseStyle.clipPath =
      "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)";
    baseStyle.boxShadow = `inset 0 0 0 ${c.borderWidth}px currentColor`;
  } else if (c.shape === "gold-circle") {
    baseStyle.borderRadius = "50%";
    baseStyle.boxShadow = `inset 0 0 0 ${c.borderWidth}px currentColor`;
  }

  return (
    <div
      className={`flex items-center justify-center select-none font-sans font-black text-center shrink-0 ${colorClass} ${bgClass} ${animate ? "animate-stamp-down" : ""}`}
      style={baseStyle}
      aria-hidden="true"
    >
      {c.text}
    </div>
  );
}
