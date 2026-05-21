import LegalLayout, { LegalSection } from './LegalLayout';

export default function TermsPage() {
  return (
    <LegalLayout title="이용약관 (Placeholder)">
      <p>
        본 약관은 PeixeTranslate(이하 “서비스”)의 이용 조건을 규정합니다. MVP 단계의 임시
        안내이며 정식 오픈 전 보완됩니다.
      </p>

      <LegalSection title="1. 서비스의 성격">
        본 서비스는 개인용 AI 번역 도구입니다. 공식 기업 사이트나 엔터프라이즈 SaaS가
        아닙니다. 운영은 페이시루아(PeixeLua)에서 진행하며 문의는 dahyeok0703@gmail.com
        으로 받습니다.
      </LegalSection>

      <LegalSection title="2. 사용자 의무">
        사용자는 본인이 권리를 가지거나 적법하게 이용할 수 있는 파일만 업로드해야 합니다.
        타인의 저작권, 초상권, 명예를 침해하는 내용은 업로드할 수 없습니다.
      </LegalSection>

      <LegalSection title="3. 결제 및 크레딧">
        현재는 결제 기능이 연동되어 있지 않으며, 모든 결제 버튼은 “준비 중” 상태입니다.
        정식 결제가 도입될 경우, 환불 정책 및 크레딧 차감 기준은 별도로 안내됩니다.
      </LegalSection>

      <LegalSection title="4. 서비스의 변경">
        서비스는 기능 개선과 정책 변경을 위해 사전 공지 후 일부 기능을 변경하거나 종료할
        수 있습니다.
      </LegalSection>
    </LegalLayout>
  );
}
