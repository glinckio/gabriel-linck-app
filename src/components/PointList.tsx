export function PointList({ points }: { points: string[] }) {
  return (
    <ul className="space-y-3">
      {points.map((point) => (
        <li key={point} className="flex gap-3 leading-relaxed text-muted">
          <span aria-hidden="true" className="text-accent">
            ▸
          </span>
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}
