import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';
import Icon from './Icon';
import { useCredits } from '../context/CreditsContext';

const NAV = [
  { to: '/workspace', label: '작업실' },
  { to: '/pricing', label: '요금' },
  { to: '/history', label: '기록' },
  { to: '/credits', label: '크레딧' },
  { to: '/notice', label: '안내' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { balance, openChargeModal } = useCredits();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo className="h-7 w-7" />
          <span className="text-base font-semibold tracking-tight text-white">
            PeixeTranslate
          </span>
          <span className="hidden text-xs text-silver-400 sm:inline">by PeixeLua</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm transition ${
                  isActive
                    ? 'text-white bg-white/[0.06]'
                    : 'text-silver-200 hover:text-white hover:bg-white/[0.04]'
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openChargeModal}
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-silver-100 transition hover:bg-white/[0.08] md:inline-flex"
            title="크레딧 충전하기"
          >
            <Icon name="coins" className="h-3.5 w-3.5 text-cyanish-300" />
            <span className="text-silver-300">크레딧</span>
            <span className="font-semibold text-white">{balance.toLocaleString()}</span>
          </button>
          <Link to="/workspace" className="btn-primary hidden md:inline-flex">
            바로 번역하기
          </Link>
          <button
            type="button"
            aria-label="메뉴 열기"
            className="btn-ghost md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink-950/95 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm ${
                    isActive ? 'bg-white/[0.06] text-white' : 'text-silver-200'
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link to="/workspace" onClick={() => setOpen(false)} className="btn-primary mt-2">
              바로 번역하기
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
