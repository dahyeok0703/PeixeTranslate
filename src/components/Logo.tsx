export default function Logo({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="peixe-g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#7adcff" />
          <stop offset="1" stopColor="#4f87ee" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0a1024" />
      <path
        d="M14 40c10-2 14-10 14-18 0 8 4 16 14 18-10 2-14 10-14 18 0-8-4-16-14-18z"
        fill="url(#peixe-g)"
      />
    </svg>
  );
}
