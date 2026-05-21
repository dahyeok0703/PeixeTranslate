import { Link } from 'react-router-dom';
import Container from '../components/Container';
import SectionHeader from '../components/SectionHeader';
import Icon, { type IconName } from '../components/Icon';
import { FEATURE_CARDS, TARGET_USERS } from '../data/featureCards';

const HERO_TABS: { id: string; label: string; description: string; to: string }[] = [
  {
    id: 'text',
    label: '텍스트',
    description: '긴 글과 짧은 문장을 자연스러운 한국어로 번역합니다.',
    to: '/workspace/text',
  },
  {
    id: 'document',
    label: '문서',
    description: 'PDF, DOCX, TXT 파일을 업로드해 번역합니다.',
    to: '/workspace/document',
  },
  {
    id: 'subtitle',
    label: '자막',
    description: 'SRT/VTT 시간 정보는 유지한 채 텍스트만 번역합니다.',
    to: '/workspace/subtitle',
  },
  {
    id: 'video',
    label: '무자막 영상',
    description: '음성을 인식해 원문 자막과 한국어 번역 자막을 만듭니다.',
    to: '/workspace/video',
  },
  {
    id: 'youtube',
    label: '유튜브 자막',
    description: '공개 자막이 있는 영상의 자막을 번역합니다. 영상을 다운로드하지 않습니다.',
    to: '/workspace/youtube',
  },
];

export default function LandingPage() {
  return (
    <div>
      <Hero />
      <FeatureSection />
      <CreditPolicySection />
      <TargetUserSection />
      <VideoFocusSection />
      <CTASection />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero-glow opacity-90" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-grid-faint bg-[size:36px_36px] opacity-[0.15]" />
      <Container className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="chip mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyanish-300" />
              한국인을 위한 AI 번역 작업실
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              자막 없는 외국어 영상도
              <br />
              <span className="bg-gradient-to-r from-cyanish-200 via-moon-200 to-moon-300 bg-clip-text text-transparent">
                한국어로.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-silver-300 sm:text-lg">
              PeixeTranslate는 한국인을 위한 개인용 AI 번역 작업실입니다. 텍스트, 문서,
              자막, 공개 유튜브 자막, 사용자가 직접 업로드한 무자막 영상/음성 파일을
              크레딧 기반으로 번역할 수 있습니다.
            </p>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-silver-400">
              크레딧이 충분하면 계속 번역할 수 있습니다. 부족하면 추가 충전 후 이어서
              이용하면 됩니다.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/workspace/video" className="btn-primary">
                <Icon name="video" className="h-4 w-4" />
                영상 번역 시작하기
              </Link>
              <Link to="/workspace/document" className="btn-secondary">
                <Icon name="document" className="h-4 w-4" />
                문서 번역하기
              </Link>
              <Link to="/pricing" className="btn-secondary">
                <Icon name="coins" className="h-4 w-4" />
                요금 보기
              </Link>
            </div>
            <p className="mt-5 text-xs text-silver-400">
              운영: 페이시루아 (PeixeLua) · 개인용 AI 번역 웹서비스
            </p>
          </div>

          <HeroBox />
        </div>
      </Container>
    </section>
  );
}

function HeroBox() {
  return (
    <div className="panel-glow p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">바로 번역 시작하기</div>
          <div className="text-xs text-silver-400">번역할 종류를 골라보세요</div>
        </div>
        <span className="chip">데모 모드</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {HERO_TABS.map((t) => (
          <Link
            key={t.id}
            to={t.to}
            className="group rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-moon-300/40 hover:bg-white/[0.06]"
          >
            <div className="text-sm font-medium text-white">{t.label}</div>
            <div className="mt-1 line-clamp-2 text-[11px] text-silver-400 group-hover:text-silver-300">
              {t.description}
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-4 divider" />
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-lg bg-white/[0.03] py-2">
          <div className="text-silver-400">텍스트</div>
          <div className="text-white">1,000자당 1C</div>
        </div>
        <div className="rounded-lg bg-white/[0.03] py-2">
          <div className="text-silver-400">자막</div>
          <div className="text-white">분당 8C</div>
        </div>
        <div className="rounded-lg bg-white/[0.03] py-2">
          <div className="text-silver-400">영상 인식</div>
          <div className="text-cyanish-200">분당 30C~</div>
        </div>
      </div>
    </div>
  );
}

function FeatureSection() {
  return (
    <section className="py-16">
      <Container>
        <SectionHeader
          eyebrow="WHAT IT DOES"
          title="모든 번역을 한 곳에서"
          description="텍스트부터 무자막 영상까지, 한국어 번역에 필요한 작업을 한 작업실에서 처리합니다."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map((f) => (
            <FeatureCardItem key={f.title} {...f} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeatureCardItem({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: IconName;
}) {
  return (
    <div className="panel group p-5 transition hover:-translate-y-0.5 hover:border-moon-300/40">
      <div className="mb-3 inline-flex rounded-xl bg-gradient-to-b from-moon-300/20 to-moon-500/10 p-2.5 text-cyanish-300">
        <Icon name={icon} className="h-5 w-5" />
      </div>
      <div className="text-base font-semibold text-white">{title}</div>
      <p className="mt-1.5 text-sm leading-relaxed text-silver-300">{description}</p>
    </div>
  );
}

function CreditPolicySection() {
  return (
    <section className="py-8">
      <Container>
        <div className="panel grid items-start gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="chip mb-3">
              <Icon name="coins" className="h-3.5 w-3.5 text-cyanish-300" />
              크레딧 이용 방식
            </div>
            <h3 className="text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">
              크레딧이 충분하면 계속 번역할 수 있습니다.
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/pricing" className="btn-primary">
                요금 보기
              </Link>
              <Link to="/credits" className="btn-secondary">
                크레딧 대시보드
              </Link>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-silver-300">
            PeixeTranslate는 크레딧 기반 번역 서비스입니다. 번역할 내용의 길이, 파일
            종류, 영상 길이, 음성 인식 여부에 따라 크레딧이 차감됩니다. 보유 크레딧이
            충분하면 계속 번역할 수 있으며, 크레딧이 부족하면 추가 구매 후 이어서
            이용할 수 있습니다.
          </p>
        </div>
      </Container>
    </section>
  );
}

function TargetUserSection() {
  return (
    <section className="py-16">
      <Container>
        <SectionHeader
          eyebrow="FOR YOU"
          title="이런 분들에게 적합합니다"
          description="개인 작업, 학습, 콘텐츠 제작에 맞춰 설계된 한국어 친화 AI 번역 도구입니다."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TARGET_USERS.map((t) => (
            <div
              key={t}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-ink-900/60 p-4"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-moon-300/15 text-cyanish-200">
                <Icon name="check" className="h-4 w-4" />
              </span>
              <p className="text-sm leading-relaxed text-silver-100">{t}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function VideoFocusSection() {
  return (
    <section className="py-16">
      <Container>
        <div className="panel-glow grid items-center gap-8 overflow-hidden p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="chip mb-3">
              <Icon name="video" className="h-3.5 w-3.5 text-cyanish-300" />
              핵심 기능
            </div>
            <h3 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
              무자막 외국어 영상,
              <br />
              <span className="bg-gradient-to-r from-cyanish-200 to-moon-300 bg-clip-text text-transparent">
                음성까지 인식해 번역
              </span>{' '}
              합니다.
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-silver-300">
              사용자가 직접 보유한 영상/음성 파일을 업로드하면, AI가 음성을 추출·인식해
              원문 자막을 만들고, 그 위에 자연스러운 한국어 번역 자막을 얹어 SRT, VTT,
              TXT 형식으로 내려받을 수 있습니다.
            </p>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-silver-400">
              유튜브 영상 자체를 다운로드하거나 URL에서 음성을 추출하지 않습니다.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/workspace/video" className="btn-primary">
                <Icon name="play" className="h-4 w-4" />
                무자막 영상 번역 사용해 보기
              </Link>
              <Link to="/pricing" className="btn-secondary">
                영상 번역 요금 보기
              </Link>
            </div>
          </div>

          <ol className="space-y-3">
            {[
              '영상/음성 파일 업로드',
              'AI 음성 인식으로 원문 추출',
              '원문 → 한국어 자연스러운 번역',
              'SRT/VTT/TXT로 다운로드',
            ].map((s, i) => (
              <li
                key={s}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-900/60 p-3"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-moon-300/15 text-sm font-semibold text-cyanish-200">
                  {i + 1}
                </span>
                <span className="text-sm text-silver-100">{s}</span>
                <Icon name="arrow-right" className="ml-auto h-4 w-4 text-silver-400" />
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

function CTASection() {
  return (
    <section className="pb-20">
      <Container>
        <div className="panel relative overflow-hidden p-8 sm:p-10">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-moon-400/20 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                지금 바로 번역해 보세요
              </h3>
              <p className="mt-1.5 text-sm text-silver-300">
                무료 체험 크레딧으로 텍스트와 자막 번역을 바로 사용할 수 있습니다.
              </p>
            </div>
            <Link to="/workspace" className="btn-primary">
              번역 작업실 열기
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
