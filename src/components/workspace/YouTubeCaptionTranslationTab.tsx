import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../../data/languageOptions';
import { estimateYoutubeCredits } from '../../data/creditRules';
import SelectField from '../SelectField';
import CreditEstimator from '../CreditEstimator';
import FileDrop, { FileSummary } from '../FileDrop';
import ResultPanel, { DownloadButton } from '../ResultPanel';
import NoticeCard from '../NoticeCard';
import Icon from '../Icon';
import { SAMPLE_YOUTUBE_RESULT } from '../../data/sampleResults';
import { useCredits } from '../../context/CreditsContext';
import InsufficientCreditsAlert from '../InsufficientCreditsAlert';

type Mode = 'public' | 'file' | 'paste';
type CheckState =
  | { kind: 'idle' }
  | { kind: 'checking' }
  | { kind: 'found'; minutes: number }
  | { kind: 'not_found' };

const MODES: { id: Mode; label: string; hint: string }[] = [
  {
    id: 'public',
    label: '공개 자막 번역',
    hint: '유튜브 영상에 제공되는 공개 자막을 번역합니다.',
  },
  {
    id: 'file',
    label: 'SRT/VTT 자막 파일 업로드',
    hint: '직접 보유한 자막 파일을 업로드해 번역합니다.',
  },
  {
    id: 'paste',
    label: '자막 텍스트 직접 붙여넣기',
    hint: '자막 텍스트를 직접 붙여넣어 번역합니다.',
  },
];

export default function YouTubeCaptionTranslationTab() {
  const { balance } = useCredits();
  const [mode, setMode] = useState<Mode>('public');
  const [url, setUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [pasted, setPasted] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('ko');
  const [check, setCheck] = useState<CheckState>({ kind: 'idle' });
  const [done, setDone] = useState(false);
  const checkTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (checkTimer.current) window.clearTimeout(checkTimer.current);
    };
  }, []);

  // Reset state when mode switches.
  useEffect(() => {
    setDone(false);
    setCheck({ kind: 'idle' });
  }, [mode]);

  const validUrl =
    url.trim().length === 0 || /youtu(\.be|be\.com)/i.test(url.trim());

  // Estimate minutes based on mode + inputs.
  const minutes = useMemo(() => {
    if (mode === 'public') {
      return check.kind === 'found' ? check.minutes : 0;
    }
    if (mode === 'file') {
      return file ? 12 : 0;
    }
    // paste
    return pasted.trim() ? Math.max(1, Math.ceil(pasted.length / 600)) : 0;
  }, [mode, check, file, pasted]);

  const credits = useMemo(
    () => (minutes ? estimateYoutubeCredits(minutes) : 8),
    [minutes],
  );
  const insufficient = minutes > 0 && credits > balance;

  const runCheck = () => {
    if (!url.trim() || !validUrl) return;
    if (checkTimer.current) window.clearTimeout(checkTimer.current);
    setCheck({ kind: 'checking' });
    setDone(false);
    // Mock outcome — alternate based on URL string so the user can try both.
    const lower = url.trim().toLowerCase();
    const hasCaptions = !/nosub|no-?caption|noccap|n_sub/i.test(lower);
    checkTimer.current = window.setTimeout(() => {
      if (hasCaptions) {
        setCheck({ kind: 'found', minutes: 12 });
      } else {
        setCheck({ kind: 'not_found' });
      }
    }, 900);
  };

  const canTranslate = (() => {
    if (insufficient) return false;
    if (mode === 'public') return check.kind === 'found';
    if (mode === 'file') return !!file;
    return pasted.trim().length > 0;
  })();

  const handleTranslate = () => {
    if (!canTranslate) return;
    setDone(true);
  };

  const detailText = (() => {
    if (mode === 'public') {
      if (check.kind === 'found')
        return `공개 자막 약 ${check.minutes}분 기준, 분당 8 크레딧`;
      return '공개 자막을 확인한 뒤 예상 크레딧이 표시됩니다.';
    }
    if (mode === 'file') {
      return file ? '업로드한 자막 파일 기준, 분당 8 크레딧' : '자막 파일을 업로드하면 예상 크레딧이 계산됩니다.';
    }
    return pasted.trim()
      ? '붙여넣은 자막 분량 기준, 분당 8 크레딧'
      : '자막 텍스트를 붙여넣으면 예상 크레딧이 계산됩니다.';
  })();

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5">
        <div className="panel space-y-4 p-5">
          <NoticeCard tone="warn" title="유튜브 영상 자체는 다운로드하지 않습니다">
            이 기능은 공개 자막 또는 사용자가 업로드한 자막 파일을 기준으로 번역합니다.
            유튜브 영상 자체를 다운로드하거나 URL에서 음성을 추출하지 않습니다.
          </NoticeCard>

          <div>
            <div className="label">번역 방식 선택</div>
            <div className="grid gap-2 sm:grid-cols-3">
              {MODES.map((m) => {
                const isActive = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition ${
                      isActive
                        ? 'border-cyanish-300/60 bg-cyanish-300/10'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-white">{m.label}</div>
                    <div className="mt-0.5 text-[11px] text-silver-400">{m.hint}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {mode === 'public' && (
            <div className="space-y-3">
              <div>
                <label className="label">유튜브 URL</label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    className="input flex-1"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={url}
                    onChange={(e) => {
                      setUrl(e.target.value);
                      setCheck({ kind: 'idle' });
                      setDone(false);
                    }}
                  />
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={runCheck}
                    disabled={!url.trim() || !validUrl || check.kind === 'checking'}
                  >
                    <Icon name="sparkle" className="h-4 w-4" />
                    공개 자막 확인
                  </button>
                </div>
                {!validUrl && (
                  <div className="mt-1 text-xs text-amber-300">
                    유효한 유튜브 URL을 입력해 주세요.
                  </div>
                )}
                <div className="mt-2 text-xs text-silver-400">
                  공개 자막이 있는 경우 번역할 수 있습니다. 공개 자막이 없는 영상은
                  직접 음성을 추출하지 않습니다.
                </div>
              </div>

              <CaptionCheckState state={check} />
            </div>
          )}

          {mode === 'file' && (
            <div className="space-y-3">
              {!file ? (
                <FileDrop
                  accept=".srt,.vtt"
                  hint="지원 형식: SRT, VTT"
                  onPick={(f) => {
                    setFile(f);
                    setDone(false);
                  }}
                />
              ) : (
                <FileSummary file={file} />
              )}
              {file && (
                <button
                  type="button"
                  className="btn-ghost text-xs"
                  onClick={() => {
                    setFile(null);
                    setDone(false);
                  }}
                >
                  다른 파일 선택
                </button>
              )}
            </div>
          )}

          {mode === 'paste' && (
            <div>
              <label className="label">자막 텍스트</label>
              <textarea
                className="input min-h-[180px] resize-y leading-relaxed font-mono text-[13px]"
                placeholder={`예시:\n00:00:01,000 --> 00:00:04,000\nWelcome back to the channel.\n\n00:00:04,200 --> 00:00:07,500\nToday I'll show you something cool.`}
                value={pasted}
                onChange={(e) => {
                  setPasted(e.target.value);
                  setDone(false);
                }}
              />
              <div className="mt-1 text-xs text-silver-400">
                자막 텍스트를 그대로 붙여넣어 주세요. 타임코드가 있는 경우 그대로 유지됩니다.
              </div>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <SelectField
              label="원본 언어"
              value={sourceLang}
              onChange={setSourceLang}
              options={SOURCE_LANGUAGES}
            />
            <SelectField
              label="번역 언어"
              value={targetLang}
              onChange={setTargetLang}
              options={TARGET_LANGUAGES}
            />
          </div>

          <NoticeCard tone="info">
            자막이 없는 유튜브 영상의 경우, 사용자가 직접 보유한 영상/음성 파일을
            업로드하면{' '}
            <Link className="underline" to="/workspace/video">
              ‘무자막 영상 번역’
            </Link>{' '}
            기능에서 처리할 수 있습니다.
          </NoticeCard>

          {insufficient && <InsufficientCreditsAlert estimated={credits} />}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              className="btn-ghost text-xs"
              onClick={() => {
                setUrl('');
                setFile(null);
                setPasted('');
                setCheck({ kind: 'idle' });
                setDone(false);
              }}
            >
              입력 초기화
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={handleTranslate}
              disabled={!canTranslate}
            >
              <Icon name="sparkle" className="h-4 w-4" />
              자막 번역하기
            </button>
          </div>
        </div>

        {done && (
          <ResultPanel
            title="유튜브 자막 번역 결과"
            subtitle={
              mode === 'public'
                ? '공개 자막 기반'
                : mode === 'file'
                  ? file?.name
                  : '붙여넣은 자막'
            }
            actions={
              <>
                <DownloadButton label="Korean SRT" />
                <DownloadButton label="Korean VTT" />
                <DownloadButton label="Korean TXT" />
              </>
            }
          >
            <div className="overflow-hidden rounded-xl border border-white/10">
              <table className="w-full text-sm">
                <thead className="bg-white/[0.03] text-xs text-silver-300">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium">#</th>
                    <th className="px-3 py-2 text-left font-medium">시간</th>
                    <th className="px-3 py-2 text-left font-medium">원문</th>
                    <th className="px-3 py-2 text-left font-medium text-cyanish-200">
                      한국어 번역
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_YOUTUBE_RESULT.map((row) => (
                    <tr key={row.index} className="border-t border-white/5 align-top">
                      <td className="px-3 py-2 text-silver-400">{row.index}</td>
                      <td className="px-3 py-2 font-mono text-[11px] text-silver-300">
                        {row.start} → {row.end}
                      </td>
                      <td className="px-3 py-2 text-silver-200">{row.original}</td>
                      <td className="px-3 py-2 text-silver-100">{row.korean}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ResultPanel>
        )}
      </div>

      <div className="space-y-4">
        <CreditEstimator estimated={credits} detail={detailText} />
        <div className="panel p-5 text-sm leading-relaxed text-silver-300">
          <div className="mb-2 font-semibold text-white">유튜브 번역 정책</div>
          <ul className="space-y-1.5">
            <li>· 유튜브 영상 자체를 다운로드하거나 음성을 추출하지 않습니다.</li>
            <li>· 공개 자막이 있는 영상의 자막을 번역합니다.</li>
            <li>· SRT/VTT 자막 파일 업로드 또는 텍스트 붙여넣기로도 번역할 수 있습니다.</li>
            <li>
              · 자막이 없는 영상은{' '}
              <Link className="underline" to="/workspace/video">
                무자막 영상 번역
              </Link>
              에서 영상 파일을 업로드해 처리해 주세요.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function CaptionCheckState({ state }: { state: CheckState }) {
  if (state.kind === 'idle') return null;
  if (state.kind === 'checking') {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-sm text-silver-200">
        <Icon name="spinner" className="h-4 w-4 animate-spin text-cyanish-300" />
        공개 자막 확인 중…
      </div>
    );
  }
  if (state.kind === 'found') {
    return (
      <div className="rounded-xl border border-emerald-300/30 bg-emerald-300/[0.08] px-3.5 py-3 text-sm text-emerald-100">
        <div className="font-semibold">공개 자막을 찾았습니다.</div>
        <div className="mt-1 text-xs text-emerald-200/80">
          예상 자막 길이 약 {state.minutes}분 · 분당 8 크레딧으로 차감됩니다.
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-xl border border-amber-300/30 bg-amber-300/[0.08] px-3.5 py-3 text-sm text-amber-100">
      <div className="font-semibold">공개 자막을 찾을 수 없습니다.</div>
      <div className="mt-1 text-xs leading-relaxed text-amber-200/90">
        SRT/VTT 파일을 업로드하거나, 직접 보유한 영상 파일을{' '}
        <Link className="underline" to="/workspace/video">
          ‘무자막 영상 번역’
        </Link>
        에서 업로드해 주세요. 본 서비스는 유튜브 URL에서 직접 음성을 추출하지 않습니다.
      </div>
    </div>
  );
}
