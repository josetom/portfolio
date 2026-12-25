type SourceCalloutProps = {
  sourceUrl: string;
  sourceName?: string;
};

export default function SourceCallout({ sourceUrl, sourceName }: SourceCalloutProps) {
  const publication = sourceName || 'the original publication';

  return (
    <aside className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-5 py-5 dark:border-neutral-800 dark:bg-white/[0.03] sm:px-6">
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        This is an excerpt. The full article is on {publication}.
      </p>
      <a
        href={sourceUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="mt-3 inline-flex items-center gap-2 text-base text-accent underline decoration-accent/40 hover:decoration-accent dark:text-accent-dark dark:decoration-accent-dark/40"
      >
        Read the full article on {publication}
        <span aria-hidden="true">→</span>
      </a>
    </aside>
  );
}
