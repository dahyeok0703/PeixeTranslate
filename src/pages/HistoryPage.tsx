import { useState } from 'react';
import Container from '../components/Container';
import SectionHeader from '../components/SectionHeader';
import Icon from '../components/Icon';
import { MOCK_JOBS, type MockJob } from '../data/mockJobs';

const FILTERS = ['전체', '텍스트 번역', '문서 번역', '자막 번역', '무자막 영상 번역', '유튜브 자막 번역'] as const;

export default function HistoryPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('전체');

  const jobs = filter === '전체' ? MOCK_JOBS : MOCK_JOBS.filter((j) => j.type === filter);

  return (
    <Container className="py-12">
      <SectionHeader
        eyebrow="HISTORY"
        title="번역 기록"
        description="최근 처리한 번역 작업을 확인하고 결과 파일을 다시 받을 수 있습니다."
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
              filter === f
                ? 'border-cyanish-300/60 bg-cyanish-300/10 text-cyanish-100'
                : 'border-white/10 bg-white/[0.03] text-silver-200 hover:bg-white/[0.06]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-white/10 md:block">
        <table className="w-full text-sm">
          <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-silver-300">
            <tr>
              <th className="px-4 py-3 text-left font-medium">번역 유형</th>
              <th className="px-4 py-3 text-left font-medium">파일명 / 미리보기</th>
              <th className="px-4 py-3 text-left font-medium">언어</th>
              <th className="px-4 py-3 text-left font-medium">사용 크레딧</th>
              <th className="px-4 py-3 text-left font-medium">날짜</th>
              <th className="px-4 py-3 text-left font-medium">상태</th>
              <th className="px-4 py-3 text-left font-medium">다운로드</th>
            </tr>
          </thead>
          <tbody className="text-silver-100">
            {jobs.map((j) => (
              <tr key={j.id} className="border-t border-white/5">
                <td className="px-4 py-3 text-silver-200">{j.type}</td>
                <td className="px-4 py-3">{j.title}</td>
                <td className="px-4 py-3 text-silver-300">
                  {j.sourceLang} → {j.targetLang}
                </td>
                <td className="px-4 py-3 text-cyanish-200">{j.credits} C</td>
                <td className="px-4 py-3 text-silver-300">{j.date}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={j.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {j.downloads.map((d) => (
                      <button
                        key={d}
                        type="button"
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-silver-200 hover:bg-white/[0.08]"
                      >
                        <Icon name="download" className="h-3 w-3" />
                        {d}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-3 md:hidden">
        {jobs.map((j) => (
          <MobileJobCard key={j.id} job={j} />
        ))}
      </div>
    </Container>
  );
}

function StatusBadge({ status }: { status: MockJob['status'] }) {
  const tone =
    status === '완료'
      ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-200'
      : status === '처리 중'
        ? 'border-cyanish-300/30 bg-cyanish-300/10 text-cyanish-200'
        : 'border-amber-300/30 bg-amber-300/10 text-amber-200';
  return <span className={`chip ${tone}`}>{status}</span>;
}

function MobileJobCard({ job }: { job: MockJob }) {
  return (
    <div className="panel p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-xs text-silver-400">{job.type}</div>
          <div className="font-medium text-white">{job.title}</div>
        </div>
        <StatusBadge status={job.status} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <div className="rounded-lg bg-white/[0.03] px-2.5 py-1.5">
          <div className="text-silver-400">언어</div>
          <div className="text-silver-100">
            {job.sourceLang} → {job.targetLang}
          </div>
        </div>
        <div className="rounded-lg bg-white/[0.03] px-2.5 py-1.5">
          <div className="text-silver-400">크레딧</div>
          <div className="text-cyanish-200">{job.credits} C</div>
        </div>
        <div className="rounded-lg bg-white/[0.03] px-2.5 py-1.5">
          <div className="text-silver-400">날짜</div>
          <div className="text-silver-100">{job.date}</div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {job.downloads.map((d) => (
          <button
            key={d}
            type="button"
            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-silver-200"
          >
            <Icon name="download" className="h-3 w-3" />
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}
