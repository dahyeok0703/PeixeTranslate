import Icon from './Icon';

export default function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2"
    >
      <div className="flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-100 shadow-soft backdrop-blur">
        <Icon name="check" className="h-4 w-4 text-emerald-300" />
        {message}
      </div>
    </div>
  );
}
