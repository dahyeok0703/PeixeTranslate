import { useCredits } from '../context/CreditsContext';
import Icon from './Icon';

type Props = {
  estimated: number;
  detail?: string;
};

export default function CreditEstimator({ estimated, detail }: Props) {
  const { balance, openChargeModal } = useCredits();
  const remaining = balance - estimated;
  const insufficient = remaining < 0;
  const missing = insufficient ? Math.abs(remaining) : 0;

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
        <div className="mt-4 rounded-xl border border-amber-300/30 bg-amber-300/[0.08] p-3.5">
          <div className="flex items-start gap-2 text-amber-100">
            <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="text-sm font-semibold">
              크레딧이 부족합니다. 크레딧을 충전한 뒤 계속 이용할 수 있습니다.
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
            <Mini label="필요 크레딧" value={`${estimated.toLocaleString()} C`} />
            <Mini label="현재 보유" value={`${balance.toLocaleString()} C`} />
            <Mini
              label="부족한 크레딧"
              value={`${missing.toLocaleString()} C`}
              accent="warn"
            />
          </div>
          <button
            type="button"
            className="btn-primary mt-3 w-full"
            onClick={openChargeModal}
          >
            <Icon name="coins" className="h-4 w-4" />
            크레딧 충전하기
          </button>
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

function Mini({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: 'warn';
}) {
  return (
    <div className="rounded-lg bg-ink-950/40 px-2.5 py-2">
      <div className="text-[10px] uppercase tracking-wider text-amber-200/70">
        {label}
      </div>
      <div
        className={`mt-0.5 text-sm font-semibold ${
          accent === 'warn' ? 'text-amber-300' : 'text-amber-100'
        }`}
      >
        {value}
      </div>
    </div>
  );
}
