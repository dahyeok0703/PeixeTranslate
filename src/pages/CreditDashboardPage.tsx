import { Link } from 'react-router-dom';
import Container from '../components/Container';
import SectionHeader from '../components/SectionHeader';
import Icon from '../components/Icon';
import NoticeCard from '../components/NoticeCard';
import { CREDIT_RULES } from '../data/creditRules';
import { RECENT_CREDIT_TRANSACTIONS } from '../data/mockJobs';
import { useCredits } from '../context/CreditsContext';

export default function CreditDashboardPage() {
  const { balance, usedThisMonth, openChargeModal } = useCredits();
  const remainingVideoMinutes = Math.floor(balance / CREDIT_RULES.videoSpeechPerMinute);
  const remainingSubtitleMinutes = Math.floor(balance / CREDIT_RULES.subtitlePerMinute);

  return (
    <Container className="py-12">
      <SectionHeader
        eyebrow="CREDITS"
        title="크레딧 대시보드"
        description="보유 크레딧과 사용 내역을 확인하세요. 크레딧이 충분하면 텍스트, 문서, 자막, 공개 유튜브 자막, 사용자가 직접 업로드한 영상/음성 파일 번역을 계속 이용할 수 있습니다."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="panel-glow p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs uppercase tracking-wider text-silver-300">
                현재 보유 크레딧
              </div>
              <div className="mt-1 text-4xl font-bold text-white">
                {balance.toLocaleString()}{' '}
                <span className="text-xl text-silver-300">C</span>
              </div>
              <div className="mt-1 text-xs text-silver-400">
                이번 달 사용: {usedThisMonth.toLocaleString()} C
              </div>
            </div>
            <button type="button" className="btn-primary" onClick={openChargeModal}>
              <Icon name="coins" className="h-4 w-4" />
              크레딧 충전하기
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
              value={`${(balance * 1000).toLocaleString()}자`}
              detail="1,000자당 1 크레딧 기준"
            />
            <EstimateCard
              icon="document"
              label="문서 번역 가능 페이지"
              value={`${Math.floor(balance / CREDIT_RULES.documentPerPage)}페이지`}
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
        <NoticeCard tone="info" title="크레딧 이용 방식">
          PeixeTranslate는 크레딧 기반 번역 서비스입니다. 번역할 내용의 길이, 파일 종류,
          영상 길이, 음성 인식 여부에 따라 크레딧이 차감됩니다. 보유 크레딧이 충분하면
          계속 번역할 수 있으며, 크레딧이 부족하면 추가 구매 후 이어서 이용할 수
          있습니다.
        </NoticeCard>
        <NoticeCard tone="warn" title="결제 데모 안내">
          현재 버전은 결제 기능이 연결되지 않은 데모입니다. “크레딧 충전하기” 버튼은
          데모 충전 모달을 열고, 잠시 잔액만 임시로 증가시킵니다.
        </NoticeCard>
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
