import { useCredits } from '../context/CreditsContext';
import Icon from './Icon';

export default function InsufficientCreditsAlert({
  estimated,
}: {
  estimated: number;
}) {
  const { balance, openChargeModal } = useCredits();
  if (estimated <= balance) return null;
  const missing = estimated - balance;

  return (
    <div className="rounded-xl border border-amber-300/30 bg-amber-300/[0.08] px-3.5 py-3 text-sm">
      <div className="flex items-start gap-2 text-amber-100">
        <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <div className="font-semibold">
            현재 크레딧으로는 이 작업을 시작할 수 없습니다.
          </div>
          <div className="mt-1 text-xs text-amber-200/90">
            예상 사용 크레딧 {estimated.toLocaleString()} · 현재 보유 {balance.toLocaleString()} ·
            부족한 크레딧 {missing.toLocaleString()}
          </div>
        </div>
      </div>
      <button
        type="button"
        className="btn-primary mt-3 w-full sm:w-auto"
        onClick={openChargeModal}
      >
        <Icon name="coins" className="h-4 w-4" />
        크레딧 충전하기
      </button>
    </div>
  );
}
