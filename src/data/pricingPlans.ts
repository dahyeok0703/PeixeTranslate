export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  credits: string;
  description: string;
  features: string[];
  cta: string;
  ctaDisabled: boolean;
  highlight?: boolean;
  badge?: string;
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: '무료 체험',
    price: '0원',
    credits: '체험 크레딧 제공',
    description: '서비스를 가볍게 살펴볼 수 있는 무료 플랜입니다.',
    features: [
      '소량 텍스트 번역',
      '파일 번역 제한',
      '무자막 영상 번역 불가',
    ],
    cta: '시작하기',
    ctaDisabled: false,
  },
  {
    id: 'light',
    name: '가볍게 번역',
    price: '3,900원',
    credits: '100 크레딧',
    description: '짧은 텍스트와 간단한 번역용입니다.',
    features: [
      '텍스트 번역 위주',
      '간단한 자막/문서 번역',
      '약 10만 자 텍스트 분량',
    ],
    cta: '준비 중',
    ctaDisabled: true,
  },
  {
    id: 'document',
    name: '문서 번역',
    price: '9,900원',
    credits: '350 크레딧',
    description: 'PDF/DOCX 문서 번역에 적합합니다.',
    features: [
      'PDF, DOCX, TXT 번역',
      '약 70페이지 문서 분량',
      '자막 파일 번역 가능',
    ],
    cta: '준비 중',
    ctaDisabled: true,
  },
  {
    id: 'bulk',
    name: '많이 번역',
    price: '19,900원',
    credits: '900 크레딧',
    description: '문서와 자막을 자주 번역하는 사용자용입니다.',
    features: [
      '대용량 문서 번역',
      '자막 파일 번역에 적합',
      '약 180페이지 문서 분량',
    ],
    cta: '준비 중',
    ctaDisabled: true,
  },
  {
    id: 'video',
    name: '영상 번역',
    price: '49,000원',
    credits: '2,500 크레딧',
    description: '무자막 영상 약 80분 처리 가능.',
    features: [
      '무자막 영상 음성 인식',
      '원문 + 한국어 자막 생성',
      'SRT/VTT 다운로드',
    ],
    cta: '준비 중',
    ctaDisabled: true,
    highlight: true,
    badge: '영상 사용자 추천',
  },
  {
    id: 'creator',
    name: '크리에이터 번역',
    price: '99,000원',
    credits: '6,000 크레딧',
    description: '무자막 영상 약 200분 처리 가능.',
    features: [
      '대량 영상 번역에 적합',
      '고정밀 인식 사용 가능',
      '자막 파일 일괄 처리',
    ],
    cta: '준비 중',
    ctaDisabled: true,
  },
];
