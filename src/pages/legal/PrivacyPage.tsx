import LegalLayout, { LegalSection } from './LegalLayout';

export default function PrivacyPage() {
  return (
    <LegalLayout title="개인정보처리방침 (Placeholder)">
      <p>
        PeixeTranslate(이하 “서비스”)는 사용자의 개인정보를 소중하게 다룹니다. 본 페이지는
        MVP 단계의 임시 안내이며, 정식 오픈 시 법령에 따라 보완될 예정입니다.
      </p>

      <LegalSection title="1. 수집하는 개인정보">
        현재 MVP는 로그인 없이 동작하며 개인정보를 수집하지 않습니다. 추후 정식 서비스에서는
        이메일, 결제 정보 등 서비스 제공에 필요한 최소한의 정보를 수집할 수 있습니다.
      </LegalSection>

      <LegalSection title="2. 파일의 처리">
        업로드한 파일은 번역 처리 목적으로만 사용됩니다. 정식 서비스에서는 일정 시간 이후
        자동 삭제 정책을 적용할 예정입니다.
      </LegalSection>

      <LegalSection title="3. 외부 서비스 연동">
        향후 번역 품질을 위해 외부 AI 모델 또는 음성 인식 서비스를 사용할 수 있으며, 그에
        따른 데이터 처리 위탁 사항은 별도로 고지할 예정입니다.
      </LegalSection>

      <LegalSection title="4. 문의">
        본 방침과 관련된 문의는 dahyeok0703@gmail.com 으로 보내주세요.
      </LegalSection>
    </LegalLayout>
  );
}
