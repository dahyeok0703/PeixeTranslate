import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/Container';
import SectionHeader from '../components/SectionHeader';
import Icon from '../components/Icon';
import NoticeCard from '../components/NoticeCard';
import { FAQ_ITEMS } from '../data/faq';

export default function NoticePage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Container className="py-12">
      <SectionHeader
        eyebrow="FAQ & NOTICE"
        title="자주 묻는 질문"
        description="PeixeTranslate를 사용하면서 자주 받는 질문과 안내 사항을 정리했습니다."
      />

      <section className="mt-8 panel p-6">
        <div className="text-sm font-semibold text-cyanish-200">크레딧 이용 방식</div>
        <p className="mt-2 text-sm leading-relaxed text-silver-200">
          PeixeTranslate는 크레딧 기반 번역 서비스입니다. 번역할 내용의 길이, 파일 종류,
          영상 길이, 음성 인식 여부에 따라 크레딧이 차감됩니다. 보유 크레딧이 충분하면
          계속 번역할 수 있으며, 크레딧이 부족하면 추가 구매 후 이어서 이용할 수
          있습니다.
        </p>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="panel">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-base font-medium text-white">Q. {item.q}</span>
                  <Icon
                    name="arrow-right"
                    className={`mt-1 h-4 w-4 shrink-0 text-silver-300 transition ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-silver-200">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <aside className="space-y-3">
          <NoticeCard tone="info" title="서비스 소개">
            PeixeTranslate는 텍스트, 문서, 자막, 무자막 영상, 유튜브 자막을 번역하는
            개인용 AI 번역 웹서비스입니다. 운영은 페이시루아(PeixeLua)에서 진행합니다.
          </NoticeCard>
          <NoticeCard tone="warn" title="저작권 안내">
            저작권이 있거나 타인의 권리를 침해하는 파일 업로드는 금지됩니다. 자세한
            내용은{' '}
            <Link className="underline" to="/legal/copyright">
              저작권 및 금지 콘텐츠 안내
            </Link>{' '}
            를 확인해 주세요.
          </NoticeCard>
          <NoticeCard tone="info" title="문의">
            서비스 관련 문의는{' '}
            <a className="underline" href="mailto:dahyeok0703@gmail.com">
              dahyeok0703@gmail.com
            </a>{' '}
            으로 보내주세요.
          </NoticeCard>
        </aside>
      </div>
    </Container>
  );
}
