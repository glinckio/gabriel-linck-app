export function TagList({ label, tags }: { label: string; tags: string[] }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded border border-line bg-raised px-3 py-1 font-mono text-xs text-accent"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
