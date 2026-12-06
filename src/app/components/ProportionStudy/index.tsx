"use client";

import Eyebrow from "@/app/components/Eyebrow";
import { usePalette } from "@/app/components/PaletteProvider";
import { contrastRatio, formatColor } from "@/app/lib/colorFormats";
import { layoutStudy } from "@/app/lib/treemap";

interface StudyColor {
  role: string;
  hex: string;
  /** 0-1 */
  share: number;
}

interface ProportionStudyProps {
  /** Largest share first. */
  colors: StudyColor[];
  artist: string | null;
}

const percent = (share: number) => {
  const rounded = Math.round(share * 100);
  return rounded < 1 ? "<1%" : `${rounded}%`;
};

const readableOn = (hex: string) =>
  contrastRatio("FFFFFF", hex) >= contrastRatio("141413", hex)
    ? "#FFFFFF"
    : "#141413";

/** The palette as a study: each field is sized by how much of the canvas it covers. */
const ProportionStudy = ({ colors, artist }: ProportionStudyProps) => {
  const { format, copiedKey, copy } = usePalette();
  const cells = layoutStudy(colors.map((c) => c.share));
  const largest = colors[0];
  const smallest = colors[colors.length - 1];

  return (
    <section
      aria-labelledby="study-heading"
      className="grid gap-x-8 gap-y-8 border-t border-ink pt-8 pb-16 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:items-start md:gap-y-12 md:pb-24"
    >
      <div className="flex flex-col gap-5 md:sticky md:top-8">
        <Eyebrow>Proportion study</Eyebrow>
        <h2
          id="study-heading"
          className="m-0 font-display text-[40px] leading-none font-normal tracking-[-0.5px] md:text-[64px] md:tracking-[-1px]"
        >
          A study in <em>five</em> colors
        </h2>
        <p className="m-0 max-w-[400px] text-[17px] leading-[1.6]">
          Each field is sized by how much of the canvas that color covers, so
          you can see the balance {artist ?? "the artist"} struck, not just the
          list. The largest field covers {percent(largest.share)} of the image;
          the smallest, {percent(smallest.share)}.
        </p>
        <dl className="m-0 flex flex-col border-t border-hairline">
          {colors.map((c) => (
            <div
              key={c.role}
              className="flex items-center gap-3 border-b border-hairline py-3 text-sm"
            >
              <span
                aria-hidden="true"
                className="size-3.5 flex-none shadow-[inset_0_0_0_1px_var(--hairline)]"
                style={{ background: `#${c.hex}` }}
              />
              <dt className="flex-1">{c.role}</dt>
              <dd className="m-0 font-mono text-[13px] font-medium text-graphite">
                {percent(c.share)} of the canvas
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid grid-cols-12 grid-rows-[repeat(6,64px)] md:grid-rows-[repeat(6,104px)]">
        {cells.map((cell) => {
          const color = colors[cell.index];
          const value = formatColor(color.hex, format);
          const key = `field-${cell.index}`;
          return (
            <button
              key={color.role}
              type="button"
              aria-label={`Copy ${value}`}
              onClick={() =>
                copy(value, `Copied ${value} to your clipboard.`, key)
              }
              className="m-0 flex min-w-0 cursor-pointer flex-col justify-end gap-2 border-0 p-3 text-left md:p-5 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-focus"
              style={{
                gridArea: `${cell.rowStart} / ${cell.colStart} / ${cell.rowStart + cell.rowSpan} / ${cell.colStart + cell.colSpan}`,
                background: `#${color.hex}`,
                color: readableOn(color.hex),
              }}
            >
              <span
                className={`font-display leading-none ${
                  color.share > 0.15
                    ? "text-[32px] md:text-[56px]"
                    : "text-xl md:text-[32px]"
                }`}
              >
                {percent(color.share)}
              </span>
              <span className="min-w-0 truncate font-mono text-[10px] font-medium md:text-[13px]">
                {copiedKey === key ? "Copied" : value}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default ProportionStudy;
