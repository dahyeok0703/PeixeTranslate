import { useMemo, useState } from 'react';
import {
  SOURCE_LANGUAGES,
  TARGET_LANGUAGES,
  TRANSLATION_PURPOSES,
} from '../../data/languageOptions';
import { estimateTextCredits, withAddOns } from '../../data/creditRules';
import SelectField from '../SelectField';
import CreditEstimator from '../CreditEstimator';
import ResultPanel from '../ResultPanel';
import Icon from '../Icon';
import { SAMPLE_TEXT_RESULT } from '../../data/sampleResults';
import { useCredits } from '../../context/CreditsContext';
import InsufficientCreditsAlert from '../InsufficientCreditsAlert';

const REFINE_ACTIONS = [
  '더 자연스럽게',
  '더 직역에 가깝게',
  '존댓말로 바꾸기',
  '짧게 요약',
  '자세히 풀어쓰기',
  '전문용어 설명하기',
  '블로그 글처럼 다듬기',
];

export default function TextTranslationTab() {
  const { balance } = useCredits();
  const [source, setSource] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('ko');
  const [purpose, setPurpose] = useState('natural');
  const [highQuality, setHighQuality] = useState(true);
  const [result, setResult] = useState<string | null>(null);
  const [activeRefine, setActiveRefine] = useState<string | null>(null);

  const chars = source.length;
  const baseCredits = estimateTextCredits(Math.max(chars, 1), highQuality);
  const estimate = useMemo(() => withAddOns(baseCredits), [baseCredits]);
  const insufficient = estimate.total > balance;

  const handleTranslate = () => {
    if (!source.trim() || insufficient) return;
    setResult(SAMPLE_TEXT_RESULT);
    setActiveRefine(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5">
        <div className="panel p-5">
          <div className="mb-3 flex items-center justify-between">
            <label className="label mb-0">원문</label>
            <div className="text-xs text-silver-400">{chars.toLocaleString()}자</div>
          </div>
          <textarea
            className="input min-h-[220px] resize-y leading-relaxed"
            placeholder="번역할 원문을 입력하세요. 긴 글도 한 번에 번역할 수 있습니다."
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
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

          {insufficient && source.trim() && (
            <div className="mt-4">
              <InsufficientCreditsAlert estimated={estimate.total} />
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-silver-200">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-white/20 bg-ink-800 accent-cyanish-400"
                checked={highQuality}
                onChange={(e) => setHighQuality(e.target.checked)}
              />
              고품질 번역 (1,000자당 2 크레딧)
            </label>
            <button
              type="button"
              className="btn-primary"
              onClick={handleTranslate}
              disabled={!source.trim() || insufficient}
            >
              <Icon name="sparkle" className="h-4 w-4" />
              번역하기
            </button>
          </div>
        </div>

        {result && (
          <ResultPanel
            title="번역 결과"
            subtitle={activeRefine ? `다듬기: ${activeRefine}` : undefined}
          >
            <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-silver-100">
              {result}
            </pre>
            <div className="mt-4 flex flex-wrap gap-2">
              {REFINE_ACTIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setActiveRefine(r)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    activeRefine === r
                      ? 'border-cyanish-300/60 bg-cyanish-300/10 text-cyanish-100'
                      : 'border-white/10 bg-white/[0.03] text-silver-200 hover:bg-white/[0.06]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </ResultPanel>
        )}
      </div>

      <div className="space-y-4">
        <CreditEstimator
          estimated={estimate.total}
          detail={`텍스트 ${chars.toLocaleString()}자 기준, ${
            highQuality ? '고품질 모드' : '일반 모드'
          }`}
        />
        <div className="panel p-5 text-sm leading-relaxed text-silver-300">
          <div className="mb-2 font-semibold text-white">번역 팁</div>
          <ul className="space-y-1.5 text-silver-300">
            <li>· 글의 목적에 맞게 “번역 목적”을 선택하면 결과 톤이 달라집니다.</li>
            <li>· 결과 아래 빠른 다듬기 버튼으로 톤을 재조정할 수 있습니다.</li>
            <li>· 크레딧이 충분하면 계속 번역할 수 있습니다.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
