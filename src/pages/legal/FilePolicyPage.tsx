import LegalLayout, { LegalSection } from './LegalLayout';
import NoticeCard from '../../components/NoticeCard';

export default function FilePolicyPage() {
  return (
    <LegalLayout title="파일 업로드 및 삭제 안내">
      <p>
        PeixeTranslate는 사용자가 업로드한 파일을 번역 처리 목적으로만 사용합니다. 본
        페이지는 파일 처리 정책에 대한 임시 안내입니다.
      </p>

      <div className="space-y-3">
        <NoticeCard tone="info">
          업로드한 파일은 번역 처리 목적으로만 사용됩니다.
        </NoticeCard>
        <NoticeCard tone="warn">
          민감한 개인정보가 포함된 파일 업로드는 주의해 주세요.
        </NoticeCard>
        <NoticeCard tone="warn">
          저작권이 있거나 타인의 권리를 침해하는 파일 업로드는 금지됩니다.
        </NoticeCard>
      </div>

      <LegalSection title="1. 처리 범위">
        텍스트, PDF, DOCX, TXT, SRT, VTT, MP4, MOV, MP3, WAV, M4A 파일을 번역 처리에
        사용합니다. 처리에는 파일 내용의 텍스트 추출 또는 음성 인식이 포함될 수 있습니다.
      </LegalSection>

      <LegalSection title="2. 보관 및 삭제">
        현재 MVP에서는 실제 저장이 이뤄지지 않습니다. 정식 서비스에서는 번역 처리 완료
        후 일정 시간이 지나면 자동으로 삭제되는 정책을 적용할 예정입니다.
      </LegalSection>

      <LegalSection title="3. 사용자의 권리">
        사용자는 본인의 파일과 처리 결과에 대한 삭제를 요청할 수 있습니다. 자세한 절차는
        정식 오픈 시 안내됩니다.
      </LegalSection>
    </LegalLayout>
  );
}
