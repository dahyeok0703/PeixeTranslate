import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Container from '../components/Container';
import TextTranslationTab from '../components/workspace/TextTranslationTab';
import DocumentTranslationTab from '../components/workspace/DocumentTranslationTab';
import SubtitleTranslationTab from '../components/workspace/SubtitleTranslationTab';
import VideoSpeechTranslationTab from '../components/workspace/VideoSpeechTranslationTab';
import YouTubeCaptionTranslationTab from '../components/workspace/YouTubeCaptionTranslationTab';
import Icon, { type IconName } from '../components/Icon';

const TABS: { id: string; label: string; icon: IconName }[] = [
  { id: 'text', label: '텍스트 번역', icon: 'text' },
  { id: 'document', label: '문서 번역', icon: 'document' },
  { id: 'subtitle', label: '자막 번역', icon: 'subtitle' },
  { id: 'video', label: '무자막 영상 번역', icon: 'video' },
  { id: 'youtube', label: '유튜브 자막 번역', icon: 'youtube' },
];

export default function WorkspacePage() {
  const params = useParams();
  const navigate = useNavigate();
  const active = useMemo(() => {
    const t = params.tab ?? 'text';
    return TABS.find((x) => x.id === t)?.id ?? 'text';
  }, [params.tab]);

  return (
    <Container className="py-10">
      <header className="mb-6">
        <div className="chip mb-3">
          <Icon name="sparkle" className="h-3.5 w-3.5 text-cyanish-300" />
          번역 작업실
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          오늘은 무엇을 번역해 볼까요?
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-silver-300">
          텍스트, 문서, 자막, 무자막 영상, 유튜브 자막을 한 작업실에서 처리합니다. 모든
          탭에서 작업 전에 예상 크레딧과 잔여 크레딧을 확인할 수 있습니다.
        </p>
      </header>

      <nav className="-mx-1 mb-6 flex items-center gap-1 overflow-x-auto pb-2">
        {TABS.map((t) => {
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => navigate(`/workspace/${t.id}`)}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm transition ${
                isActive
                  ? 'border-moon-300/40 bg-moon-300/[0.08] text-white shadow-glow'
                  : 'border-white/10 bg-white/[0.03] text-silver-200 hover:bg-white/[0.06]'
              }`}
            >
              <Icon name={t.icon} className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </nav>

      <section>
        {active === 'text' && <TextTranslationTab />}
        {active === 'document' && <DocumentTranslationTab />}
        {active === 'subtitle' && <SubtitleTranslationTab />}
        {active === 'video' && <VideoSpeechTranslationTab />}
        {active === 'youtube' && <YouTubeCaptionTranslationTab />}
      </section>
    </Container>
  );
}
