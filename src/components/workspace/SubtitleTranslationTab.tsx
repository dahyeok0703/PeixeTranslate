import { useMemo, useState } from 'react';
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../../data/languageOptions';
import { estimateSubtitleCredits } from '../../data/creditRules';
import { estimateMinutesFromFile, formatBytes, formatMinutes } from '../../utils/format';
import SelectField from '../SelectField';
import CreditEstimator from '../CreditEstimator';
import FileDrop, { FileSummary } from '../FileDrop';
import ResultPanel, { DownloadButton } from '../ResultPanel';
import NoticeCard from '../NoticeCard';
import Icon from '../Icon';
import { SAMPLE_SUBTITLE_RESULT } from '../../data/sampleResults';
import { useCredits } from '../../context/CreditsContext';
import InsufficientCreditsAlert from '../InsufficientCreditsAlert';

export default function SubtitleTranslationTab() {
  const { balance } = useCredits();
  const [file, setFile] = useState<File | null>(null);
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('ko');
  const [done, setDone] = useState(false);

  const minutes = file ? Math.max(1, Math.round(estimateMinutesFromFile(file) * 5)) : 0;
  const credits = useMemo(
    () => (minutes ? estimateSubtitleCredits(minutes) : 8),
    [minutes],
  );
  const insufficient = !!file && credits > balance;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5">
        <div className="panel space-y-4 p-5">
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
            <FileSummary
              file={file}
              extras={[
                { label: '파일 크기', value: formatBytes(file.size) },
                { label: '예상 자막 길이', value: formatMinutes(minutes) },
                { label: '형식', value: file.name.split('.').pop()?.toUpperCase() ?? 'SRT' },
              ]}
            />
          )}
          <NoticeCard tone="info">
            자막 시간 정보는 유지한 채 텍스트만 번역합니다.
          </NoticeCard>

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

          {insufficient && <InsufficientCreditsAlert estimated={credits} />}

          <div className="flex flex-wrap items-center justify-between gap-3">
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
            <div className="ml-auto">
              <button
                type="button"
                className="btn-primary"
                onClick={() => !insufficient && setDone(true)}
                disabled={!file || insufficient}
              >
                <Icon name="sparkle" className="h-4 w-4" />
                자막 번역 시작
              </button>
            </div>
          </div>
        </div>

        {done && (
          <ResultPanel
            title="자막 번역 결과"
            subtitle={file?.name}
            actions={
              <>
                <DownloadButton label="Korean SRT" />
                <DownloadButton label="Korean VTT" />
                <DownloadButton label="TXT transcript" />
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
                  {SAMPLE_SUBTITLE_RESULT.map((row) => (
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
        <CreditEstimator
          estimated={credits}
          detail={
            file
              ? `약 ${formatMinutes(minutes)} 분량, 분당 8 크레딧`
              : '파일을 업로드하면 예상 크레딧이 계산됩니다.'
          }
        />
        <div className="panel p-5 text-sm leading-relaxed text-silver-300">
          <div className="mb-2 font-semibold text-white">자막 번역 안내</div>
          <ul className="space-y-1.5">
            <li>· SRT/VTT의 타임코드는 그대로 유지됩니다.</li>
            <li>· 텍스트만 자연스러운 한국어로 번역합니다.</li>
            <li>· 길이가 긴 자막은 두 줄로 자동 분할됩니다.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
