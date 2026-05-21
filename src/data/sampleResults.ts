export const SAMPLE_TEXT_RESULT = `이 글은 자연스러운 한국어 문장으로 다듬어진 번역 결과 예시입니다.
원문의 의미를 유지하면서, 어색한 번역체를 줄이고 한국어 사용자가 읽기 편한 흐름으로 정리합니다.

이런 식으로 결과 패널에 번역된 본문이 나타나며, 아래 빠른 다듬기 버튼으로 결과를 다시 조정할 수 있습니다.`;

export const SAMPLE_DOCUMENT_RESULT = `# 번역 결과 미리보기 (demo)

## 요약
이 문서는 무선 통신 기술의 최신 동향과 차세대 네트워크가 미디어 산업에 미치는 영향을 다룹니다.

## 주요 내용
1. 차세대 네트워크는 영상 스트리밍 품질을 크게 개선합니다.
2. 저지연 환경에서 실시간 상호작용 서비스가 확대됩니다.
3. 에지 컴퓨팅이 콘텐츠 전달 방식을 바꾸고 있습니다.

## 결론
차세대 네트워크 도입은 영상·미디어 서비스 사업자에게 새로운 기회를 제공합니다.`;

export type SampleSubtitleRow = {
  index: number;
  start: string;
  end: string;
  original: string;
  korean: string;
};

export const SAMPLE_SUBTITLE_RESULT: SampleSubtitleRow[] = [
  {
    index: 1,
    start: '00:00:01,200',
    end: '00:00:04,000',
    original: 'Welcome back to the channel.',
    korean: '채널에 다시 오신 것을 환영합니다.',
  },
  {
    index: 2,
    start: '00:00:04,200',
    end: '00:00:07,800',
    original: "Today we're going to talk about something a lot of you asked for.",
    korean: '오늘은 많은 분들이 요청해주신 주제를 이야기해볼게요.',
  },
  {
    index: 3,
    start: '00:00:08,000',
    end: '00:00:11,400',
    original: 'It might sound simple, but the details matter a lot.',
    korean: '단순해 보일 수도 있지만, 세부 내용이 정말 중요합니다.',
  },
  {
    index: 4,
    start: '00:00:11,600',
    end: '00:00:15,200',
    original: "Let's start with the basics and slowly move into the advanced part.",
    korean: '기본부터 시작해서 차근차근 심화 단계로 넘어가 보겠습니다.',
  },
  {
    index: 5,
    start: '00:00:15,500',
    end: '00:00:19,000',
    original: 'If you find this helpful, leave a comment and let me know.',
    korean: '도움이 되셨다면 댓글로 알려주세요.',
  },
];

export const SAMPLE_VIDEO_TRANSCRIPT = [
  "Hi everyone, welcome back to the channel.",
  "In this video I want to walk through something that I personally find really useful.",
  "I'll explain the idea first, then show a quick example, and finally wrap up with what I learned.",
  "Let's get into it.",
];

export const SAMPLE_VIDEO_TRANSCRIPT_KO = [
  '안녕하세요 여러분, 다시 만나서 반가워요.',
  '이번 영상에서는 제가 개인적으로 정말 유용하다고 느낀 내용을 차근차근 설명드리려고 합니다.',
  '먼저 개념을 짚어드린 다음, 간단한 예시를 보여드리고, 마지막에 정리하면서 마무리할게요.',
  '그럼 바로 시작해 볼게요.',
];

export const SAMPLE_YOUTUBE_RESULT: SampleSubtitleRow[] = [
  {
    index: 1,
    start: '00:00:00,500',
    end: '00:00:03,800',
    original: 'In this video, we look at something hidden in plain sight.',
    korean: '이번 영상에서는 사실 눈앞에 있지만 잘 보이지 않는 부분을 다뤄봅니다.',
  },
  {
    index: 2,
    start: '00:00:04,000',
    end: '00:00:07,900',
    original: 'It changes how a lot of people think about the topic.',
    korean: '이 주제를 바라보는 많은 사람들의 시각이 이걸 본 후로 달라집니다.',
  },
  {
    index: 3,
    start: '00:00:08,100',
    end: '00:00:12,400',
    original: "And once you see it, you can't really unsee it.",
    korean: '그리고 한 번 알아채면 더 이상 모른 척하기 어려워집니다.',
  },
];
