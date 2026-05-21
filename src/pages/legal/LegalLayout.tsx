import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Container from '../../components/Container';

const LINKS = [
  { to: '/legal/privacy', label: '개인정보처리방침' },
  { to: '/legal/terms', label: '이용약관' },
  { to: '/legal/files', label: '파일 업로드 및 삭제 안내' },
  { to: '/legal/copyright', label: '저작권 및 금지 콘텐츠' },
];

export default function LegalLayout({
  title,
  eyebrow = '법적 고지',
  updatedAt = '2026-05-01',
  children,
}: {
  title: string;
  eyebrow?: string;
  updatedAt?: string;
  children: ReactNode;
}) {
  const { pathname } = useLocation();
  return (
    <Container className="py-12">
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="text-xs font-semibold uppercase tracking-wider text-cyanish-300">
            {eyebrow}
          </div>
          <nav className="mt-3 flex flex-row flex-wrap gap-1 lg:flex-col lg:gap-0.5">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`rounded-lg px-3 py-2 text-sm transition ${
                  pathname === l.to
                    ? 'bg-white/[0.06] text-white'
                    : 'text-silver-300 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </aside>

        <article className="panel p-6 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h1>
          <div className="mt-1 text-xs text-silver-400">최종 업데이트 · {updatedAt}</div>
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-silver-200">
            {children}
          </div>
        </article>
      </div>
    </Container>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-2">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      <div className="text-silver-200">{children}</div>
    </section>
  );
}
