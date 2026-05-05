type Props = {
  message: string | null;
};

export default function CopyToast({ message }: Props) {
  if (!message) return null;
  return (
    <div
      key={message}
      className="animate-toast-rise fixed bottom-8 left-1/2 z-50 bg-ink-500 text-paper-50 px-5 py-3 font-serif text-sm shadow-paper"
      style={{ borderRadius: 4 }}
      role="status"
      aria-live="polite"
    >
      ✓ {message}
    </div>
  );
}
