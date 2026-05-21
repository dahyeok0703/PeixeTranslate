export const CREDIT_RULES = {
  textPer1000Chars: 1,
  textHighQualityPer1000Chars: 2,
  documentPerPage: 5,
  subtitlePerMinute: 8,
  youtubePerMinute: 8,
  videoSpeechPerMinute: 30,
  videoSpeechHighAccuracyPerMinute: 50,
  videoSpeechMinimum: 30,
  summaryAddOnRate: 0.2,
  naturalKoreanPolishingRate: 0.3,
};

export const INITIAL_CREDITS = 1200;
export const USED_THIS_MONTH = 430;

export type CreditEstimate = {
  base: number;
  addOns: { label: string; value: number }[];
  total: number;
};

export function withAddOns(
  base: number,
  options: { summary?: boolean; polish?: boolean } = {},
): CreditEstimate {
  const addOns: { label: string; value: number }[] = [];
  let total = base;
  if (options.summary) {
    const v = Math.round(base * CREDIT_RULES.summaryAddOnRate);
    addOns.push({ label: '요약 추가 (+20%)', value: v });
    total += v;
  }
  if (options.polish) {
    const v = Math.round(base * CREDIT_RULES.naturalKoreanPolishingRate);
    addOns.push({ label: '자연스러운 한국어 다듬기 (+30%)', value: v });
    total += v;
  }
  return { base, addOns, total };
}

export function estimateTextCredits(chars: number, highQuality = false): number {
  const per = highQuality
    ? CREDIT_RULES.textHighQualityPer1000Chars
    : CREDIT_RULES.textPer1000Chars;
  return Math.max(1, Math.ceil((chars / 1000) * per));
}

export function estimateDocumentCredits(pages: number): number {
  return Math.max(CREDIT_RULES.documentPerPage, pages * CREDIT_RULES.documentPerPage);
}

export function estimateSubtitleCredits(minutes: number): number {
  return Math.max(
    CREDIT_RULES.subtitlePerMinute,
    Math.ceil(minutes * CREDIT_RULES.subtitlePerMinute),
  );
}

export function estimateYoutubeCredits(minutes: number): number {
  return Math.max(
    CREDIT_RULES.youtubePerMinute,
    Math.ceil(minutes * CREDIT_RULES.youtubePerMinute),
  );
}

export function estimateVideoSpeechCredits(minutes: number, highAccuracy = false): number {
  const per = highAccuracy
    ? CREDIT_RULES.videoSpeechHighAccuracyPerMinute
    : CREDIT_RULES.videoSpeechPerMinute;
  const raw = Math.ceil(minutes * per);
  return Math.max(CREDIT_RULES.videoSpeechMinimum, raw);
}
