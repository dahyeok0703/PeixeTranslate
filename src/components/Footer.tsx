import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-ink-950/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo className="h-7 w-7" />
            <div className="text-base font-semibold text-white">PeixeTranslate</div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-silver-300">
            한국인을 위한 AI 번역 작업실. 텍스트, 문서, 자막, 무자막 영상까지.
          </p>
          <p className="mt-3 text-xs text-silver-400">운영: 페이시루아 (PeixeLua)</p>
          <p className="mt-1 text-xs text-silver-400">
            문의: <a className="hover:text-white" href="mailto:dahyeok0703@gmail.com">dahyeok0703@gmail.com</a>
          </p>
        </div>

        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-silver-300">
            서비스
          </div>
          <ul className="space-y-2 text-sm text-silver-200">
            <li><Link to="/workspace" className="hover:text-white">번역 작업실</Link></li>
            <li><Link to="/pricing" className="hover:text-white">요금</Link></li>
            <li><Link to="/history" className="hover:text-white">번역 기록</Link></li>
            <li><Link to="/credits" className="hover:text-white">크레딧</Link></li>
          </ul>
        </div>

        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-silver-300">
            안내
          </div>
          <ul className="space-y-2 text-sm text-silver-200">
            <li><Link to="/notice" className="hover:text-white">자주 묻는 질문</Link></li>
            <li><Link to="/legal/files" className="hover:text-white">파일 업로드 및 삭제 안내</Link></li>
            <li><Link to="/legal/copyright" className="hover:text-white">저작권 및 금지 콘텐츠</Link></li>
          </ul>
        </div>

        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-silver-300">
            정책
          </div>
          <ul className="space-y-2 text-sm text-silver-200">
            <li><Link to="/legal/privacy" className="hover:text-white">개인정보처리방침</Link></li>
            <li><Link to="/legal/terms" className="hover:text-white">이용약관</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 text-xs text-silver-400 sm:flex-row sm:items-center">
          <div>© 2026 PeixeLua. PeixeTranslate is a PeixeLua project.</div>
          <div className="text-silver-400">
            본 서비스는 공식 기업 사이트가 아닌 개인용 AI 번역 웹서비스입니다.
          </div>
        </div>
      </div>
    </footer>
  );
}
