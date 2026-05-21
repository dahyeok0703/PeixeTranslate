export type FeatureCard = {
  title: string;
  description: string;
  icon: 'text' | 'document' | 'subtitle' | 'video' | 'youtube' | 'polish';
};

export const FEATURE_CARDS: FeatureCard[] = [
  {
    title: '텍스트 번역',
    description: '긴 글과 짧은 문장을 자연스러운 한국어로 번역합니다.',
    icon: 'text',
  },
  {
    title: '문서 번역',
    description: 'PDF, DOCX, TXT 파일을 업로드하고 번역 결과를 확인합니다.',
    icon: 'document',
  },
  {
    title: '자막 파일 번역',
    description: 'SRT/VTT 자막의 시간 정보를 유지하면서 번역합니다.',
    icon: 'subtitle',
  },
  {
    title: '무자막 영상 번역',
    description: '영상 속 음성을 인식해 원문 자막과 한국어 번역 자막을 생성합니다.',
    icon: 'video',
  },
  {
    title: '유튜브 자막 번역',
    description: '공개 자막 또는 사용자가 업로드한 자막 파일을 기준으로 번역합니다.',
    icon: 'youtube',
  },
  {
    title: '자연스러운 한국어 다듬기',
    description: '번역체를 줄이고 한국어 문장으로 자연스럽게 정리합니다.',
    icon: 'polish',
  },
];

export const TARGET_USERS = [
  '해외 논문과 PDF를 읽어야 하는 대학생',
  '외국어 리포트와 자료를 정리해야 하는 직장인',
  '해외 유튜브 영상 내용을 한국어로 보고 싶은 사용자',
  'SRT/VTT 자막 파일을 한국어로 번역하고 싶은 크리에이터',
  '긴 외국어 글을 자연스러운 한국어로 바꾸고 싶은 사용자',
];
