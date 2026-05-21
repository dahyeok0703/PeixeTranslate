import { useCallback, useRef, useState } from 'react';
import Icon from './Icon';

type Props = {
  accept: string;
  hint: string;
  onPick: (file: File) => void;
};

export default function FileDrop({ accept, hint, onPick }: Props) {
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      onPick(files[0]);
    },
    [onPick],
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        handleFiles(e.dataTransfer.files);
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
      }}
      className={`group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
        drag
          ? 'border-cyanish-300/60 bg-cyanish-300/[0.06]'
          : 'border-white/15 bg-white/[0.02] hover:border-moon-300/40 hover:bg-white/[0.04]'
      }`}
    >
      <div className="rounded-2xl bg-gradient-to-b from-moon-300/20 to-moon-500/10 p-3 text-cyanish-300">
        <Icon name="upload" className="h-6 w-6" />
      </div>
      <div>
        <div className="font-medium text-white">파일을 끌어다 놓거나 클릭하여 업로드</div>
        <div className="mt-1 text-xs text-silver-400">{hint}</div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}

export function FileSummary({
  file,
  extras,
}: {
  file: File;
  extras?: { label: string; value: string }[];
}) {
  const sizeMb = (file.size / 1024 / 1024).toFixed(2);
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-800/60 p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="truncate font-medium text-white">{file.name}</div>
          <div className="mt-0.5 text-xs text-silver-400">{sizeMb} MB</div>
        </div>
        <span className="chip">업로드 완료</span>
      </div>
      {extras && extras.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {extras.map((e) => (
            <div key={e.label} className="rounded-lg bg-white/[0.03] px-3 py-2">
              <div className="text-[11px] text-silver-400">{e.label}</div>
              <div className="text-sm text-silver-100">{e.value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
