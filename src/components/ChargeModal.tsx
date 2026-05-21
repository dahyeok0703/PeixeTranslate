import { useEffect, useState } from 'react';
import { PRICING_PLANS } from '../data/pricingPlans';
import Icon from './Icon';

type Props = {
  open: boolean;
  onClose: () => void;
  onAddDemoCredits: (amount: number) => void;
};

const DEMO_AMOUNTS = [100, 350, 900, 2500];

export default function ChargeModal({ open, onClose, onAddDemoCredits }: Props) {
  const [selected, setSelected] = useState<number>(900);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const paidPlans = PRICING_PLANS.filter((p) => p.id !== 'free');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="charge-modal-title"
    >
      <div
        className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="panel-glow relative z-10 w-full max-w-lg">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <Icon name="coins" className="h-5 w-5 text-cyanish-300" />
              <h2 id="charge-modal-title" className="text-base font-semibold text-white">
                크레딧 충전 데모
              </h2>
            </div>
            <p className="mt-1 text-xs text-silver-300">
              현재 버전은 결제 기능이 연결되지 않은 데모입니다. 실제 서비스에서는 결제
              완료 후 크레딧이 충전됩니다.
            </p>
          </div>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="btn-ghost px-2"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 px-5 py-5">
          <div>
            <div className="label">크레딧 패키지 선택 (데모)</div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {paidPlans.map((p) => {
                const amount =
                  Number(p.credits.replace(/[^0-9]/g, '')) || DEMO_AMOUNTS[0];
                const isSel = amount === selected;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelected(amount)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                      isSel
                        ? 'border-cyanish-300/60 bg-cyanish-300/10 text-white'
                        : 'border-white/10 bg-white/[0.03] text-silver-200 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="text-xs text-silver-400">{p.name}</div>
                    <div className="font-semibold">{amount.toLocaleString()} C</div>
                    <div className="text-[11px] text-silver-400">{p.price}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-amber-300/20 bg-amber-300/[0.06] px-3.5 py-3 text-xs leading-relaxed text-amber-100">
            “데모 충전”은 결제 없이 임시로 잔액만 증가시키는 기능입니다. 정식 오픈
            전까지는 실제 결제가 발생하지 않습니다.
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-white/10 px-5 py-4 sm:flex-row sm:justify-end">
          <button type="button" className="btn-secondary" onClick={onClose}>
            닫기
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => onAddDemoCredits(selected)}
          >
            <Icon name="coins" className="h-4 w-4" />
            데모로 크레딧 추가 (+{selected.toLocaleString()} C)
          </button>
        </div>
      </div>
    </div>
  );
}
