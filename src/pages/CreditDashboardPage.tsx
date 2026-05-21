import { Link } from 'react-router-dom';
import Container from '../components/Container';
import SectionHeader from '../components/SectionHeader';
import Icon from '../components/Icon';
import {
  CREDIT_RULES,
  INITIAL_CREDITS,
  USED_THIS_MONTH,
} from '../data/creditRules';
import { RECENT_CREDIT_TRANSACTIONS } from '../data/mockJobs';

export default function CreditDashboardPage() {
  const remaining = INITIAL_CREDITS;
  const remainingVideoMinutes = Math.floor(remaining / CREDIT_RULES.videoSpeechPerMinute);
  const remainingSubtitleMinutes = Math.floor(remaining / CREDIT_RULES.subtitlePerMinute);

  return (
    <Container className="py-12">
      <SectionHeader
        eyebrow="CREDITS"
        title="크레딧 대시보드"
        description="보유 크레딧과 사용 내역을 확인하고, 번역 작업에 얼마나 사용할 수 있는지 한눈에 파악하세요."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="panel-glow p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-silver-300">
                현재 보유 크레딧
              </div>
              <div className="mt-1 text-4xl font-bold text-white">
                {remaining.toLocaleString()} <span className="text-xl text-silver-300">C</span>
              </div>
              <div className="mt-1 text-xs text-silver-400">
                이번 달 사용: {USED_THIS_MONTH.toLocaleString()} C
              </div>
            </div>
            <button type="button" className="btn-primary" disabled>
              <Icon name="coins" className="h-4 w-4" />
              크레딧 충전 (준비 중)
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <EstimateCard
              icon="video"
              label="무자막 영상 번역 가능 시간"
              value={`${remainingVideoMinutes}분`}
              detail="일반 인식 (분당 30 크레딧) 기준"
            />
            <EstimateCard
              icon="subtitle"
              label="자막 파일 번역 가능 시간"
              value={`${remainingSubtitleMinutes}분`}
              detail="SRT/VTT 분당 8 크레딧 기준"
            />
            <EstimateCard
              icon="text"
              label="텍스트 번역 가능 분량"
              value={`${(remaining * 1000).toLocaleString()}자`}
              detail="1,000자당 1 크레딧 기준"
            />
            <EstimateCard
              icon="document"
              label="문서 번역 가능 페이지"
              value={`${Math.floor(remaining / CREDIT_RULES.documentPerPage)}페이지`}
              detail="페이지당 5 크레딧 기준"
            />
          </div>
        </div>

        <div className="panel p-6">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-semibold text-white">최근 크레딧 거래</div>
            <Link to="/history" className="text-xs text-silver-300 hover:text-white">
              번역 기록 보기 →
            </Link>
          </div>
          <ul className="divide-y divide-white/5">
            {RECENT_CREDIT_TRANSACTIONS.map((t) => (
              <li key={t.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="text-sm text-silver-100">{t.label}</div>
                  <div className="text-xs text-silver-400">{t.date}</div>
                </div>
                <div
                  className={`text-sm font-semibold ${
                    t.delta >= 0 ? 'text-emerald-300' : 'text-silver-100'
                  }`}
                >
                  {t.delta >= 0 ? '+' : ''}
                  {t.delta.toLocaleString()} C
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        <div className="panel p-5">
          <div className="mb-2 text-sm font-semibold text-white">크레딧 사용 안내</div>
          <ul className="space-y-1.5 text-sm leading-relaxed text-silver-300">
            <li>· 텍스트 1,000자당 1 크레딧 (고품질 2 크레딧)</li>
            <li>· 문서 페이지당 5 크레딧</li>
            <li>· 자막/유튜브 자막 분당 8 크레딧</li>
            <li>· 무자막 영상 음성 인식 분당 30 크레딧 (고정밀 50)</li>
            <li>· 영상 번역 최소 차감 30 크레딧</li>
          </ul>
        </div>
        <div className="panel p-5">
          <div className="mb-2 text-sm font-semibold text-white">정확한 차감 안내</div>
          <p className="text-sm leading-relaxed text-silver-300">
            예상 크레딧과 실제 차감은 미세하게 다를 수 있습니다. 실제 차감은 영상 길이,
            인식 모드, 부가 옵션(요약, 자연스러운 한국어 다듬기)에 따라 결정됩니다.
          </p>
        </div>
      </div>
    </Container>
  );
}

function EstimateCard({
  icon,
  label,
  value,
  detail,
}: {
  icon: 'video' | 'subtitle' | 'text' | 'document';
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center gap-2 text-xs text-silver-300">
        <Icon name={icon} className="h-4 w-4 text-cyanish-300" />
        {label}
      </div>
      <div className="mt-1 text-xl font-semibold text-white">{value}</div>
      <div className="mt-0.5 text-[11px] text-silver-400">{detail}</div>
    </div>
  );
}
