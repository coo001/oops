import HeaderMast from "./components/HeaderMast";
import ExcuseApp from "./components/ExcuseApp";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[560px] px-4 py-6 md:px-8 md:py-10">
      <HeaderMast />
      <ExcuseApp />
      <footer className="mt-10 text-center font-serif text-xs text-ink-100">
        ※ 본 변명은 효과를 보장하지 아니합니다.
      </footer>
    </main>
  );
}
