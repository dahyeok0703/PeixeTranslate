export type JobStatus = '완료' | '처리 중' | '실패';

export type MockJob = {
  id: string;
  type: '무자막 영상 번역' | '문서 번역' | '자막 번역' | '텍스트 번역' | '유튜브 자막 번역';
  title: string;
  sourceLang: string;
  targetLang: string;
  credits: number;
  date: string;
  status: JobStatus;
  downloads: string[];
};

export const MOCK_JOBS: MockJob[] = [
  {
    id: 'job-001',
    type: '무자막 영상 번역',
    title: 'interview_clip.mp4',
    sourceLang: '영어',
    targetLang: '한국어',
    credits: 300,
    date: '2026-05-18',
    status: '완료',
    downloads: ['Korean SRT', 'Korean VTT', '원문 TXT'],
  },
  {
    id: 'job-002',
    type: '문서 번역',
    title: 'research_report.pdf',
    sourceLang: '영어',
    targetLang: '한국어',
    credits: 85,
    date: '2026-05-15',
    status: '완료',
    downloads: ['번역 TXT', '비교 보기'],
  },
  {
    id: 'job-003',
    type: '자막 번역',
    title: 'lecture_subtitle.srt',
    sourceLang: '일본어',
    targetLang: '한국어',
    credits: 72,
    date: '2026-05-12',
    status: '완료',
    downloads: ['Korean SRT', 'Korean VTT'],
  },
  {
    id: 'job-004',
    type: '텍스트 번역',
    title: '긴 글 번역 — 외신 기사',
    sourceLang: '영어',
    targetLang: '한국어',
    credits: 12,
    date: '2026-05-10',
    status: '완료',
    downloads: ['TXT'],
  },
  {
    id: 'job-005',
    type: '유튜브 자막 번역',
    title: '공개 자막 기반 — 다큐멘터리 클립',
    sourceLang: '영어',
    targetLang: '한국어',
    credits: 96,
    date: '2026-05-08',
    status: '완료',
    downloads: ['Korean SRT', 'Korean VTT'],
  },
];

export type CreditTransaction = {
  id: string;
  label: string;
  delta: number;
  date: string;
};

export const RECENT_CREDIT_TRANSACTIONS: CreditTransaction[] = [
  { id: 't-001', label: '무료 체험 크레딧 지급', delta: 200, date: '2026-05-01' },
  { id: 't-002', label: '텍스트 번역 사용', delta: -12, date: '2026-05-10' },
  { id: 't-003', label: '문서 번역 사용', delta: -85, date: '2026-05-15' },
  { id: 't-004', label: '무자막 영상 번역 사용', delta: -300, date: '2026-05-18' },
  { id: 't-005', label: '자막 번역 사용', delta: -33, date: '2026-05-20' },
];
