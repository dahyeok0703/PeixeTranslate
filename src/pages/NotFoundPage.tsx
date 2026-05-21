import { Link } from 'react-router-dom';
import Container from '../components/Container';

export default function NotFoundPage() {
  return (
    <Container className="py-24">
      <div className="mx-auto max-w-md text-center">
        <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyanish-300">
          404
        </div>
        <h1 className="mt-2 text-3xl font-bold text-white">페이지를 찾을 수 없어요</h1>
        <p className="mt-3 text-sm text-silver-300">
          요청하신 페이지가 이동되었거나 존재하지 않습니다.
        </p>
        <Link to="/" className="btn-primary mt-6 inline-flex">
          홈으로 돌아가기
        </Link>
      </div>
    </Container>
  );
}
