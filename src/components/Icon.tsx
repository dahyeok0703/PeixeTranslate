import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { name: IconName };

export type IconName =
  | 'text'
  | 'document'
  | 'subtitle'
  | 'video'
  | 'youtube'
  | 'polish'
  | 'download'
  | 'upload'
  | 'sparkle'
  | 'check'
  | 'spinner'
  | 'play'
  | 'info'
  | 'shield'
  | 'arrow-right'
  | 'coins';

export default function Icon({ name, className = 'h-5 w-5', ...rest }: IconProps) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...rest,
  };
  switch (name) {
    case 'text':
      return (
        <svg {...common}>
          <path d="M4 6h16M4 12h16M4 18h10" />
        </svg>
      );
    case 'document':
      return (
        <svg {...common}>
          <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
          <path d="M14 3v6h5" />
        </svg>
      );
    case 'subtitle':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 11h6M7 15h10" />
        </svg>
      );
    case 'video':
      return (
        <svg {...common}>
          <rect x="3" y="6" width="14" height="12" rx="2" />
          <path d="m17 10 4-2v8l-4-2z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="3" />
          <path d="m10 9 6 3-6 3z" fill="currentColor" />
        </svg>
      );
    case 'polish':
      return (
        <svg {...common}>
          <path d="M5 12h6M5 18h10" />
          <path d="m17 4 1.5 3L22 8.5 18.5 10 17 13l-1.5-3L12 8.5 15.5 7z" />
        </svg>
      );
    case 'download':
      return (
        <svg {...common}>
          <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
          <path d="M5 21h14" />
        </svg>
      );
    case 'upload':
      return (
        <svg {...common}>
          <path d="M12 21V9m0 0 4 4m-4-4-4 4" />
          <path d="M5 3h14" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
          <path d="m6 6 2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );
    case 'spinner':
      return (
        <svg {...common}>
          <path d="M12 3a9 9 0 1 0 9 9" />
        </svg>
      );
    case 'play':
      return (
        <svg {...common}>
          <path d="m6 4 14 8L6 20z" fill="currentColor" />
        </svg>
      );
    case 'info':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8h.01M11 12h1v5h1" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6z" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...common}>
          <path d="M5 12h14m0 0-5-5m5 5-5 5" />
        </svg>
      );
    case 'coins':
      return (
        <svg {...common}>
          <ellipse cx="9" cy="7" rx="6" ry="3" />
          <path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7" />
          <path d="M9 14c0 1.7 2.7 3 6 3s6-1.3 6-3v-3" />
          <ellipse cx="15" cy="11" rx="6" ry="3" />
        </svg>
      );
  }
}
