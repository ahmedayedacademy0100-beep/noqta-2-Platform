import type { GuideBlock } from "@/content/guide";
import { useI18n } from "@/i18n";

/** Renders the bilingual body blocks shared by the guide and the About page. */
export function ProseBlocks({ blocks }: { blocks: GuideBlock[] }) {
  const { pick } = useI18n();
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        if (block.kind === "list") {
          return (
            <ul key={index} className="space-y-2.5">
              {block.en.map((line, lineIndex) => (
                <li
                  key={lineIndex}
                  className="flex gap-3 text-sm leading-7 text-muted-foreground sm:text-[15px] sm:leading-8"
                >
                  <span
                    aria-hidden
                    className="mt-3 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{pick(line, block.ar[lineIndex] ?? line)}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (block.kind === "note") {
          return (
            <p
              key={index}
              className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm leading-7 font-semibold text-foreground"
            >
              {pick(block.en, block.ar)}
            </p>
          );
        }
        return (
          <p
            key={index}
            className="text-sm leading-8 text-muted-foreground sm:text-[15px]"
          >
            {pick(block.en, block.ar)}
          </p>
        );
      })}
    </div>
  );
}
