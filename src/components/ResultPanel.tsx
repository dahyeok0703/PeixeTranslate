import type { ReactNode } from 'react';
import Icon from './Icon';

type Props = {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  actions?: ReactNode;
};

export default function ResultPanel({
  title = '번역 결과 미리보기',
  subtitle,
  children,
  actions,
}: Props) {
  return (
    <div className="panel-glow">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <Icon name="sparkle" className="h-4 w-4 text-cyanish-300" />
            <span className="font-semibold">{title}</span>
          </div>
          {subtitle && <div className="mt-0.5 text-xs text-silver-400">{subtitle}</div>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
      <div className="px-5 py-5">{children}</div>
    </div>
  );
}

export function DownloadButton({
  label,
  onClick,
}: {
  label: string;
  onClick?: () => void;
}) {
  return (
    <button type="button" className="btn-secondary" onClick={onClick}>
      <Icon name="download" className="h-4 w-4" />
      {label}
    </button>
  );
}
