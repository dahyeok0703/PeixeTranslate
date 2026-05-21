import LegalLayout, { LegalSection } from './LegalLayout';
import NoticeCard from '../../components/NoticeCard';

export default function CopyrightPage() {
  return (
    <LegalLayout title="저작권 및 금지 콘텐츠 안내">
      <p>
        PeixeTranslate에서 처리할 수 있는 콘텐츠와 처리해서는 안 되는 콘텐츠를 안내합니다.
      </p>

      <div className="space-y-3">
        <NoticeCard tone="warn">
          저작권이 있거나 타인의 권리를 침해하는 파일 업로드는 금지됩니다.
        </NoticeCard>
        <NoticeCard tone="warn">
          유튜브 영상 자체를 다운로드하거나 저장하지 않습니다.
        </NoticeCard>
        <NoticeCard tone="info">
          유튜브 기능은 공개 자막 또는 사용자가 업로드한 자막 파일 기준으로만 작동합니다.
        </NoticeCard>
      </div>

      <LegalSection title="1. 업로드 가능한 콘텐츠">
        본인이 직접 제작했거나 법적으로 이용 권한이 있는 파일만 업로드해 주세요. 예:
        본인 강의 영상, 본인이 작성한 문서, 사용 허가 받은 자막 파일.
      </LegalSection>

      <LegalSection title="2. 업로드 금지 콘텐츠">
        타인의 저작권, 초상권, 사생활을 침해하는 콘텐츠, 불법 도촬·도청 자료, 불법
        다운로드/캡처된 영상 등은 업로드할 수 없습니다.
      </LegalSection>

      <LegalSection title="3. 유튜브 관련 안내">
        본 서비스는 유튜브 영상을 다운로드하지 않습니다. 공개 자막이 제공되는 영상 또는
        사용자가 직접 업로드한 자막 파일을 기준으로만 번역합니다. 자막이 없는 유튜브
        영상의 경우, 사용자가 적법하게 보유한 영상 파일을 “무자막 영상 번역”에 업로드해
        처리할 수 있습니다.
      </LegalSection>

      <LegalSection title="4. 위반 시 조치">
        위반이 확인되면 처리 중단, 결과 삭제, 서비스 이용 제한 등의 조치를 취할 수
        있습니다.
      </LegalSection>
    </LegalLayout>
  );
}
