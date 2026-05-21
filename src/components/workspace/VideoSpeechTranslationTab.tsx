import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ACCURACY_MODES,
  SUBTITLE_LENGTHS,
  TARGET_LANGUAGES,
  VIDEO_SOURCE_LANGUAGES,
  VIDEO_TRANSLATION_STYLES,
} from '../../data/languageOptions';
import { estimateVideoSpeechCredits } from '../../data/creditRules';
import { estimateMinutesFromFile, formatBytes, formatMinutes } from '../../utils/format';
import SelectField from '../SelectField';
import CreditEstimator from '../CreditEstimator';
import FileDrop, { FileSummary } from '../FileDrop';
import JobProgress, { VIDEO_JOB_STEPS } from '../JobProgress';
import ResultPanel, { DownloadButton } from '../ResultPanel';
import NoticeCard from '../NoticeCard';
import Icon from '../Icon';
import {
  SAMPLE_VIDEO_TRANSCRIPT,
  SAMPLE_VIDEO_TRANSCRIPT_KO,
} from '../../data/sampleResults';
import { useCredits } from '../../context/CreditsContext';
import InsufficientCreditsAlert from '../InsufficientCreditsAlert';

const LONG_VIDEO_THRESHOLD_MIN = 30;
const SPLIT_RECOMMENDATION_MIN = 120;

export default function VideoSpeechTranslationTab() {
  const { balance } = useCredits();
  const [file, setFile] = useState<File | null>(null);
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('ko');
  const [style, setStyle] = useState('natural');
  const [length, setLength] = useState('normal');
  const [accuracy, setAccuracy] = useState('normal');
  const [step, setStep] = useState(-1);
  const timerRef = useRef<number | null>(null);

  const minutes = file ? estimateMinutesFromFile(file) : 0;
  const credits = useMemo(
    () => (minutes ? estimateVideoSpeechCredits(minutes, accuracy === 'high') : 30),
    [minutes, accuracy],
  );
  const insufficient = !!file && credits > balance;
  const isLong = minutes >= LONG_VIDEO_THRESHOLD_MIN;
  const isVeryLong = minutes >= SPLIT_RECOMMENDATION_MIN;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const startJob = () => {
    if (!file || insufficient) return;
    setStep(0);
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setStep((s) => {
        const next = s + 1;
        if (next >= VIDEO_JOB_STEPS.length) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          return VIDEO_JOB_STEPS.length;
        }
        return next;
      });
    }, 900);
  };

  const reset = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setFile(null);
    setStep(-1);
  };

  const done = step >= VIDEO_JOB_STEPS.length;
  const running = step >= 0 && !done;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5">
        <div className="panel space-y-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <Icon name="video" className="h-5 w-5 text-cyanish-300" />
                무자막 영상 번역
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-silver-300">
                사용자가 직접 업로드한 영상/음성 파일만 처리합니다. AI가 음성을 인식해
                원문 자막과 한국어 번역 자막을 만들어드립니다.
              </p>
            </div>
            <span className="chip">핵심 기능</span>
          </div>

          {!file ? (
            <FileDrop
              accept=".mp4,.mov,.mp3,.wav,.m4a"
              hint="지원 형식: MP4, MOV, MP3, WAV, M4A (데모 모드)"
              onPick={(f) => {
                setFile(f);
                setStep(-1);
              }}
            />
          ) : (
            <FileSummary
              file={file}
              extras={[
                { label: '파일 크기', value: formatBytes(file.size) },
                { label: '예상 영상 길이', value: formatMinutes(minutes) },
                {
                  label: '정확도 모드',
                  value: accuracy === 'high' ? '고정밀 인식' : '일반 인식',
                },
              ]}
            />
          )}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <SelectField
              label="원본 언어"
              value={sourceLang}
              onChange={setSourceLang}
              options={VIDEO_SOURCE_LANGUAGES}
            />
            <SelectField
              label="번역 언어"
              value={targetLang}
              onChange={setTargetLang}
              options={TARGET_LANGUAGES}
            />
            <SelectField
              label="번역 스타일"
              value={style}
              onChange={setStyle}
              options={VIDEO_TRANSLATION_STYLES}
            />
            <SelectField
              label="자막 길이"
              value={length}
              onChange={setLength}
              options={SUBTITLE_LENGTHS}
            />
            <SelectField
              label="인식 모드"
              value={accuracy}
              onChange={setAccuracy}
              options={ACCURACY_MODES}
            />
          </div>

          <NoticeCard tone="warn">
            저작권이 있거나 타인의 권리를 침해하는 파일 업로드는 금지됩니다. 사용자는
            업로드한 파일을 처리할 권리를 보유하고 있어야 합니다.
          </NoticeCard>
          <NoticeCard tone="info">
            업로드한 영상/음성 파일은 번역 처리 목적으로만 사용됩니다. 무자막 영상
            번역은 음성 인식 비용이 포함되어 일반 자막 번역보다 더 많은 크레딧을
            사용합니다.
          </NoticeCard>
          {isLong && (
            <NoticeCard tone="warn">
              긴 영상은 처리 시간이 오래 걸릴 수 있으며, 영상 길이에 따라 크레딧이 많이
              사용될 수 있습니다.
            </NoticeCard>
          )}
          {isVeryLong && (
            <NoticeCard tone="warn">
              긴 영상은 나누어 업로드하는 것을 권장합니다.
            </NoticeCard>
          )}

          {insufficient && <InsufficientCreditsAlert estimated={credits} />}

          <div className="flex flex-wrap items-center justify-between gap-3">
            {file && (
              <button type="button" className="btn-ghost text-xs" onClick={reset}>
                다른 파일 선택
              </button>
            )}
            <div className="ml-auto">
              <button
                type="button"
                className="btn-primary"
                onClick={startJob}
                disabled={!file || running || insufficient}
              >
                <Icon name="play" className="h-4 w-4" />
                {done ? '다시 처리하기' : '영상 번역 시작'}
              </button>
            </div>
          </div>
        </div>

        {step >= 0 && <JobProgress steps={VIDEO_JOB_STEPS} currentStep={step} />}

        {done && (
          <ResultPanel
            title="무자막 영상 번역 결과"
            subtitle={file?.name}
            actions={
              <>
                <DownloadButton label="Korean SRT" />
                <DownloadButton label="Korean VTT" />
                <DownloadButton label="Korean TXT" />
                <DownloadButton label="원문 TXT" />
              </>
            }
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-silver-300">
                  원문 인식 결과
                </div>
                <ul className="space-y-2 rounded-xl border border-white/10 bg-white/[0.02] p-3 text-sm leading-relaxed text-silver-200">
                  {SAMPLE_VIDEO_TRANSCRIPT.map((line, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[11px] text-silver-400">{i + 1}.</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyanish-300">
                  한국어 번역 자막
                </div>
                <ul className="space-y-2 rounded-xl border border-moon-300/20 bg-moon-300/[0.04] p-3 text-sm leading-relaxed text-silver-100">
                  {SAMPLE_VIDEO_TRANSCRIPT_KO.map((line, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[11px] text-silver-400">{i + 1}.</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ResultPanel>
        )}
      </div>

      <div className="space-y-4">
        <CreditEstimator
          estimated={credits}
          detail={
            file
              ? `예상 영상 길이 ${formatMinutes(minutes)} · ${
                  accuracy === 'high'
                    ? '고정밀 인식 (분당 50)'
                    : '일반 인식 (분당 30)'
                } · 최소 30 크레딧`
              : '파일을 업로드하면 예상 크레딧이 계산됩니다.'
          }
        />
        <div className="panel p-5 text-sm leading-relaxed text-silver-300">
          <div className="mb-2 font-semibold text-white">처리 단계</div>
          <ol className="space-y-1.5 text-silver-300">
            {VIDEO_JOB_STEPS.map((s, i) => (
              <li key={s}>
                <span className="mr-2 text-silver-400">{i + 1}.</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
