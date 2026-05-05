import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "oops 公式 — 공식 변명 발급 사무소",
  description: "사유를 진술하시면 5단계 강도의 공식 변명을 발급해드립니다.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
