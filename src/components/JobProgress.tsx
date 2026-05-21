import Icon from './Icon';

export const VIDEO_JOB_STEPS = [
  '파일 업로드 완료',
  '음성 추출 중',
  '음성 인식 중',
  '원문 자막 생성 중',
  '한국어 번역 중',
  '결과 파일 생성 중',
  '완료',
];

type Props = {
  steps: string[];
  currentStep: number; // -1 idle, 0..steps.length-1 active, >=steps.length done
};

export default function JobProgress({ steps, currentStep }: Props) {
  if (currentStep < 0) return null;
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
      <div className="mb-3 text-xs font-medium uppercase tracking-wider text-silver-300">
        처리 단계
      </div>
      <ol className="space-y-2">
        {steps.map((s, i) => {
          const done = i < currentStep;
          const active = i === currentStep;
          return (
            <li key={s} className="flex items-center gap-3">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${
                  done
                    ? 'bg-emerald-400/20 text-emerald-300'
                    : active
                      ? 'bg-cyanish-300/20 text-cyanish-200'
                      : 'bg-white/[0.05] text-silver-400'
                }`}
              >
                {done ? <Icon name="check" className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span
                className={`text-sm ${
                  done ? 'text-silver-200' : active ? 'text-white' : 'text-silver-400'
                }`}
              >
                {s}
              </span>
              {active && (
                <Icon name="spinner" className="ml-auto h-4 w-4 animate-spin text-cyanish-300" />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
