import type { ReactNode } from 'react';
import Icon, { type IconName } from './Icon';

type Tone = 'info' | 'warn' | 'success';

const toneStyles: Record<Tone, string> = {
  info: 'border-moon-300/20 bg-moon-300/[0.06] text-moon-100',
  warn: 'border-amber-300/20 bg-amber-300/[0.06] text-amber-100',
  success: 'border-emerald-300/20 bg-emerald-300/[0.06] text-emerald-100',
};

const toneIcon: Record<Tone, IconName> = {
  info: 'info',
  warn: 'shield',
  success: 'check',
};

export default function NoticeCard({
  tone = 'info',
  children,
  title,
}: {
  tone?: Tone;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex gap-3 rounded-xl border px-3.5 py-3 text-sm ${toneStyles[tone]}`}>
      <Icon name={toneIcon[tone]} className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
      <div className="min-w-0">
        {title && <div className="mb-0.5 font-semibold">{title}</div>}
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
