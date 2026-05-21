export type LanguageOption = { value: string; label: string };

export const SOURCE_LANGUAGES: LanguageOption[] = [
  { value: 'auto', label: '자동 감지' },
  { value: 'en', label: '영어' },
  { value: 'ja', label: '일본어' },
  { value: 'zh', label: '중국어' },
  { value: 'es', label: '스페인어' },
  { value: 'fr', label: '프랑스어' },
  { value: 'de', label: '독일어' },
  { value: 'ko', label: '한국어' },
];

export const TARGET_LANGUAGES: LanguageOption[] = [
  { value: 'ko', label: '한국어' },
  { value: 'en', label: '영어' },
  { value: 'ja', label: '일본어' },
  { value: 'zh', label: '중국어' },
];

export const VIDEO_SOURCE_LANGUAGES: LanguageOption[] = [
  { value: 'auto', label: '자동 감지' },
  { value: 'en', label: '영어' },
  { value: 'ja', label: '일본어' },
  { value: 'zh', label: '중국어' },
  { value: 'es', label: '스페인어' },
  { value: 'other', label: '기타' },
];

export const TRANSLATION_PURPOSES: LanguageOption[] = [
  { value: 'natural', label: '자연스러운 한국어' },
  { value: 'literal', label: '직역에 가깝게' },
  { value: 'polite', label: '공손한 문체' },
  { value: 'academic_report', label: '과제/리포트용' },
  { value: 'academic_paper', label: '논문/학술용' },
  { value: 'business_email', label: '비즈니스 메일용' },
  { value: 'youtube', label: '유튜브 자막용' },
  { value: 'blog', label: '블로그 글처럼' },
  { value: 'webnovel', label: '웹소설/대사체' },
  { value: 'news', label: '뉴스 기사체' },
];

export const VIDEO_TRANSLATION_STYLES: LanguageOption[] = [
  { value: 'natural', label: '자연스러운 한국어' },
  { value: 'literal', label: '직역에 가깝게' },
  { value: 'youtube', label: '유튜브 자막용' },
  { value: 'study', label: '학습용 설명 포함' },
  { value: 'glossary', label: '전문용어 풀이 포함' },
];

export const SUBTITLE_LENGTHS: LanguageOption[] = [
  { value: 'short', label: '짧게' },
  { value: 'normal', label: '보통' },
  { value: 'long', label: '길게' },
];

export const ACCURACY_MODES: LanguageOption[] = [
  { value: 'normal', label: '일반 인식' },
  { value: 'high', label: '고정밀 인식' },
];
