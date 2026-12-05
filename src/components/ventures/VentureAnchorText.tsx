import type { VentureAnchor } from "@/data/ventures";

/** A sentence whose middle part is a plain, followable link to the venture's own site. */
export function VentureAnchorText({ anchor, url, className }: { anchor: VentureAnchor; url: string; className?: string }) {
  const [before, text, after] = anchor;
  return (
    <p className={className}>
      {before}
      <a href={url} target="_blank" rel="noopener" className="font-semibold text-primary underline underline-offset-4">
        {text}
      </a>
      {after}
    </p>
  );
}
