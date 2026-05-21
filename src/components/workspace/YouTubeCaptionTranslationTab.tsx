import { useMemo, useState } from 'react';
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../../data/languageOptions';
import { estimateYoutubeCredits } from '../../data/creditRules';
import SelectField from '../SelectField';
import CreditEstimator from '../CreditEstimator';
import FileDrop, { FileSummary } from '../FileDrop';
import ResultPanel, { DownloadButton } from '../ResultPanel';
import NoticeCard from '../NoticeCard';
import Icon from '../Icon';
import { SAMPLE_YOUTUBE_RESULT } from '../../data/sampleResults';

export default function YouTubeCaptionTranslationTab() {
  const [url, setUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('ko');
  const [done, setDone] = useState(false);

  const minutes = url || file ? 12 : 0;
  const credits = useMemo(
    () => (minutes ? estimateYoutubeCredits(minutes) : 8),
    [minutes],
  );

  const canRun = (url.trim().length > 0 || !!file) && !done;
  const validUrl =
    url.trim().length === 0 || /youtu(\.be|be\.com)/i.test(url.trim());

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5">
        <div className="panel space-y-4 p-5">
          <NoticeCard tone="info" title="유튜브 자막 번역 안내">
            유튜브 영상 자체를 다운로드하지 않습니다. 공개 자막 또는 사용자가 업로드한
            자막 파일을 기준으로 번역합니다.
          </NoticeCard>

          <div>
            <label className="label">유튜브 URL</label>
            <input
              className="input"
              placeholder="https://www.youtube.com/watch?v=..."
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setDone(false);
              }}
            />
            {!validUrl && (
              <div className="mt-1 text-xs text-amber-300">
                유효한 유튜브 URL을 입력해 주세요.
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-silver-400">
            <div className="h-px flex-1 bg-white/10" />
            또는 자막 파일 직접 업로드
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {!file ? (
            <FileDrop
              accept=".srt,.vtt"
              hint="자막이 없는 영상은 ‘무자막 영상 번역’ 탭을 이용해 주세요."
              onPick={(f) => {
                setFile(f);
                setDone(false);
              }}
            />
          ) : (
            <FileSummary file={file} />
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

          <NoticeCard tone="warn">
            자막이 없는 유튜브 영상의 경우, 영상 파일을 직접 보유하고 있다면 ‘무자막
            영상 번역’ 기능에서 업로드해 처리할 수 있습니다.
          </NoticeCard>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {(file || url) && (
              <button
                type="button"
                className="btn-ghost text-xs"
                onClick={() => {
                  setFile(null);
                  setUrl('');
                  setDone(false);
                }}
              >
                입력 초기화
              </button>
            )}
            <div className="ml-auto">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setDone(true)}
                disabled={!canRun || !validUrl}
              >
                <Icon name="sparkle" className="h-4 w-4" />
                자막 번역 시작
              </button>
            </div>
          </div>
        </div>

        {done && (
          <ResultPanel
            title="유튜브 자막 번역 결과"
            subtitle={file ? file.name : '공개 자막 기반'}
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
        <CreditEstimator
          estimated={credits}
          detail={
            url || file
              ? `자막 기준 약 ${minutes}분, 분당 8 크레딧`
              : 'URL을 입력하거나 자막 파일을 업로드하면 예상 크레딧이 계산됩니다.'
          }
        />
        <div className="panel p-5 text-sm leading-relaxed text-silver-300">
          <div className="mb-2 font-semibold text-white">사용 시 유의사항</div>
          <ul className="space-y-1.5">
            <li>· 유튜브 영상 자체는 다운로드하지 않습니다.</li>
            <li>· 공개 자막이 없는 영상은 번역 대상이 아닙니다.</li>
            <li>· 자막이 없다면 영상 파일을 “무자막 영상 번역”에 업로드해 주세요.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
