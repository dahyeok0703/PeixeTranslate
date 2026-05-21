import { useMemo, useState } from 'react';
import {
  SOURCE_LANGUAGES,
  TARGET_LANGUAGES,
  TRANSLATION_PURPOSES,
} from '../../data/languageOptions';
import { estimateDocumentCredits } from '../../data/creditRules';
import {
  estimateCharsFromPages,
  estimatePagesFromFile,
  formatBytes,
} from '../../utils/format';
import SelectField from '../SelectField';
import CreditEstimator from '../CreditEstimator';
import FileDrop, { FileSummary } from '../FileDrop';
import ResultPanel, { DownloadButton } from '../ResultPanel';
import NoticeCard from '../NoticeCard';
import Icon from '../Icon';
import { SAMPLE_DOCUMENT_RESULT } from '../../data/sampleResults';
import { useCredits } from '../../context/CreditsContext';
import InsufficientCreditsAlert from '../InsufficientCreditsAlert';

export default function DocumentTranslationTab() {
  const { balance } = useCredits();
  const [file, setFile] = useState<File | null>(null);
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('ko');
  const [purpose, setPurpose] = useState('natural');
  const [view, setView] = useState<'result' | 'compare' | null>(null);

  const pages = file ? estimatePagesFromFile(file) : 0;
  const characters = pages ? estimateCharsFromPages(pages) : 0;
  const credits = useMemo(
    () => (pages ? estimateDocumentCredits(pages) : 5),
    [pages],
  );

  const insufficient = !!file && credits > balance;

  const handleTranslate = () => {
    if (!file || insufficient) return;
    setView('result');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5">
        <div className="panel space-y-4 p-5">
          {!file ? (
            <FileDrop
              accept=".pdf,.docx,.txt"
              hint="지원 형식: PDF, DOCX, TXT (최대 50 MB, 데모 모드)"
              onPick={setFile}
            />
          ) : (
            <FileSummary
              file={file}
              extras={[
                { label: '파일 크기', value: formatBytes(file.size) },
                { label: '예상 페이지', value: `${pages.toLocaleString()} 페이지` },
                {
                  label: '예상 글자 수',
                  value: `${characters.toLocaleString()}자`,
                },
              ]}
            />
          )}
          {file && (
            <button
              type="button"
              className="btn-ghost text-xs"
              onClick={() => {
                setFile(null);
                setView(null);
              }}
            >
              다른 파일 선택
            </button>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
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
            <SelectField
              label="번역 목적"
              value={purpose}
              onChange={setPurpose}
              options={TRANSLATION_PURPOSES}
            />
          </div>

          <NoticeCard tone="info">
            업로드한 파일은 번역 처리 목적으로만 사용됩니다. 민감한 개인정보가 포함된
            파일 업로드는 주의해 주세요.
          </NoticeCard>

          {insufficient && <InsufficientCreditsAlert estimated={credits} />}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-silver-400">
              지원 형식: <span className="text-silver-200">PDF · DOCX · TXT</span>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={handleTranslate}
              disabled={!file || insufficient}
            >
              <Icon name="sparkle" className="h-4 w-4" />
              문서 번역 시작
            </button>
          </div>
        </div>

        {view && (
          <ResultPanel
            title="문서 번역 결과"
            subtitle={file?.name}
            actions={
              <>
                <DownloadButton label="번역된 TXT 다운로드" />
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setView('result')}
                >
                  번역 결과 보기
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setView('compare')}
                >
                  원문/번역 비교 보기
                </button>
              </>
            }
          >
            {view === 'result' ? (
              <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-silver-100">
                {SAMPLE_DOCUMENT_RESULT}
              </pre>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-silver-300">
                    원문 (요약)
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-sm leading-relaxed text-silver-200">
                    This document covers recent trends in wireless communication and the
                    impact of next-generation networks on the media industry. It outlines
                    improvements in streaming quality, low-latency interactive services,
                    and the role of edge computing in content delivery.
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyanish-300">
                    번역 결과
                  </div>
                  <pre className="whitespace-pre-wrap break-words rounded-xl border border-moon-300/20 bg-moon-300/[0.04] p-3 font-sans text-sm leading-relaxed text-silver-100">
                    {SAMPLE_DOCUMENT_RESULT}
                  </pre>
                </div>
              </div>
            )}
          </ResultPanel>
        )}
      </div>

      <div className="space-y-4">
        <CreditEstimator
          estimated={credits}
          detail={
            file
              ? `약 ${pages.toLocaleString()}페이지 기준, 페이지당 5 크레딧`
              : '파일을 업로드하면 예상 크레딧이 계산됩니다.'
          }
        />
        <div className="panel p-5 text-sm leading-relaxed text-silver-300">
          <div className="mb-2 font-semibold text-white">문서 번역 안내</div>
          <ul className="space-y-1.5">
            <li>· 표/이미지 안의 텍스트는 인식이 제한될 수 있습니다.</li>
            <li>· 결과는 TXT 형식으로 다운로드할 수 있습니다.</li>
            <li>· 원문/번역 비교 보기로 검수가 가능합니다.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
