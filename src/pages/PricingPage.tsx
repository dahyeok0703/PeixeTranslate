import Container from '../components/Container';
import SectionHeader from '../components/SectionHeader';
import NoticeCard from '../components/NoticeCard';
import Icon from '../components/Icon';
import { PRICING_PLANS } from '../data/pricingPlans';
import { useCredits } from '../context/CreditsContext';

export default function PricingPage() {
  const { openChargeModal, balance } = useCredits();

  return (
    <Container className="py-12">
      <SectionHeader
        eyebrow="PRICING"
        title="필요한 만큼 충전해서 번역하세요."
        description="크레딧을 구매하면 보유량만큼 텍스트, 문서, 자막, 영상 음성 번역을 이용할 수 있습니다. 부족하면 언제든 추가 충전할 수 있습니다."
      />

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-silver-400">
          현재 보유 크레딧:{' '}
          <span className="font-semibold text-white">{balance.toLocaleString()} C</span>
        </div>
        <button type="button" className="btn-secondary" onClick={openChargeModal}>
          <Icon name="coins" className="h-4 w-4" />
          데모 충전 열기
        </button>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRICING_PLANS.map((p) => (
          <article
            key={p.id}
            className={`panel relative flex h-full flex-col p-6 ${
              p.highlight
                ? 'border-moon-300/40 shadow-glow ring-1 ring-moon-300/20'
                : ''
            }`}
          >
            {p.badge && (
              <div className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-cyanish-300 to-moon-300 px-3 py-1 text-[11px] font-semibold text-ink-950">
                {p.badge}
              </div>
            )}
            <div className="text-sm font-semibold text-cyanish-200">{p.name}</div>
            <div className="mt-2 text-3xl font-bold text-white">{p.price}</div>
            <div className="mt-1 text-sm text-silver-300">{p.credits}</div>
            <p className="mt-3 text-sm leading-relaxed text-silver-300">{p.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-silver-200">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Icon name="check" className="mt-0.5 h-4 w-4 text-cyanish-300" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <button
                type="button"
                className={p.ctaDisabled ? 'btn-secondary w-full' : 'btn-primary w-full'}
                onClick={openChargeModal}
              >
                {p.cta}
              </button>
              {p.ctaDisabled && (
                <div className="mt-2 text-center text-[11px] text-silver-400">
                  결제 미연결 — 클릭하면 데모 충전 안내가 열립니다.
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        <NoticeCard tone="info" title="크레딧 이용 방식">
          PeixeTranslate는 크레딧 기반 번역 서비스입니다. 번역할 내용의 길이, 파일 종류,
          영상 길이, 음성 인식 여부에 따라 크레딧이 차감됩니다. 보유 크레딧이 충분하면
          계속 번역할 수 있으며, 크레딧이 부족하면 추가 구매 후 이어서 이용할 수
          있습니다.
        </NoticeCard>
        <NoticeCard tone="warn" title="결제 안내">
          실제 결제 기능은 아직 연결하지 않았습니다. 모든 구매 버튼은 “준비 중”
          상태이며, 클릭하면 데모 충전 안내 모달이 열립니다.
        </NoticeCard>
      </div>

      <section className="mt-12">
        <SectionHeader title="크레딧 사용 기준" />
        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-silver-300">
              <tr>
                <th className="px-4 py-3 text-left font-medium">번역 종류</th>
                <th className="px-4 py-3 text-left font-medium">단위</th>
                <th className="px-4 py-3 text-left font-medium">크레딧</th>
              </tr>
            </thead>
            <tbody className="text-silver-100">
              {[
                ['텍스트 번역', '1,000자당', '1 크레딧'],
                ['고품질 AI 텍스트 번역', '1,000자당', '2 크레딧'],
                ['문서 번역', '페이지당', '5 크레딧'],
                ['자막 파일 번역 (SRT/VTT)', '1분당', '8 크레딧'],
                ['유튜브 공개 자막 번역', '1분당', '8 크레딧'],
                ['사용자 업로드 영상/음성 번역 (일반)', '1분당', '30 크레딧'],
                ['사용자 업로드 영상/음성 번역 (고정밀)', '1분당', '50 크레딧'],
                ['영상/음성 번역 최소 차감', '회당', '30 크레딧'],
                ['요약 부가 옵션', '추가', '+20%'],
                ['자연스러운 한국어 다듬기', '추가', '+30%'],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-white/5">
                  <td className="px-4 py-2.5">{row[0]}</td>
                  <td className="px-4 py-2.5 text-silver-300">{row[1]}</td>
                  <td className="px-4 py-2.5">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </Container>
  );
}
