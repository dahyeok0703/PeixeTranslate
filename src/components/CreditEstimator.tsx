import { INITIAL_CREDITS } from '../data/creditRules';
import Icon from './Icon';

type Props = {
  estimated: number;
  balance?: number;
  detail?: string;
};

export default function CreditEstimator({
  estimated,
  balance = INITIAL_CREDITS,
  detail,
}: Props) {
  const remaining = balance - estimated;
  const insufficient = remaining < 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
      <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-silver-300">
        <Icon name="coins" className="h-4 w-4 text-cyanish-300" />
        크레딧 사용 예상
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Stat label="예상 사용" value={`${estimated.toLocaleString()} C`} accent="cyan" />
        <Stat label="현재 보유" value={`${balance.toLocaleString()} C`} />
        <Stat
          label="번역 후 잔여"
          value={`${remaining.toLocaleString()} C`}
          accent={insufficient ? 'warn' : 'good'}
        />
      </div>
      {detail && <div className="mt-3 text-xs text-silver-400">{detail}</div>}
      {insufficient && (
        <div className="mt-3 rounded-lg border border-amber-300/20 bg-amber-300/[0.06] px-3 py-2 text-xs text-amber-200">
          크레딧이 부족합니다. 요금 페이지에서 크레딧 패키지를 확인하세요.
        </div>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: 'cyan' | 'good' | 'warn';
}) {
  const color =
    accent === 'cyan'
      ? 'text-cyanish-300'
      : accent === 'warn'
        ? 'text-amber-300'
        : accent === 'good'
          ? 'text-emerald-300'
          : 'text-white';
  return (
    <div className="rounded-xl bg-white/[0.03] px-3 py-2.5">
      <div className="text-[11px] text-silver-400">{label}</div>
      <div className={`mt-0.5 text-base font-semibold ${color}`}>{value}</div>
    </div>
  );
}
