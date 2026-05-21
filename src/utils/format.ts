export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export function formatMinutes(min: number): string {
  if (min < 1) return `${Math.round(min * 60)}초`;
  const m = Math.floor(min);
  const s = Math.round((min - m) * 60);
  if (s === 0) return `${m}분`;
  return `${m}분 ${s}초`;
}

// Pseudo-random but deterministic estimate from file size.
export function estimateMinutesFromFile(file: File): number {
  // Assume ~10 MB per minute as a rough heuristic for demo.
  return Math.max(0.5, Math.round((file.size / (1024 * 1024) / 10) * 10) / 10);
}

export function estimatePagesFromFile(file: File): number {
  // ~70 KB per page heuristic.
  return Math.max(1, Math.ceil(file.size / 1024 / 70));
}

export function estimateCharsFromPages(pages: number): number {
  return pages * 1800;
}
