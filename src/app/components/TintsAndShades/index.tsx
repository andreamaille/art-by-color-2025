"use client";

import { buttonClass } from "@/app/components/Button/styles";
import Eyebrow from "@/app/components/Eyebrow";
import { usePalette } from "@/app/components/PaletteProvider";
import { formatColor } from "@/app/lib/colorFormats";
import { rampsToCss, rampsToTailwind, slug } from "@/app/lib/paletteCss";
import { RAMP_STEPS, ramp } from "@/app/lib/ramps";

interface TintsAndShadesProps {
  colors: { role: string; hex: string }[];
}

const TintsAndShades = ({ colors }: TintsAndShadesProps) => {
  const { format, copiedKey, copy } = usePalette();
  const total = colors.length * RAMP_STEPS.length;

  return (
    <section
      aria-labelledby="ramps-heading"
      className="flex flex-col gap-8 border-t border-ink pt-8 pb-16 md:gap-10 md:pb-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="flex flex-col gap-3">
          <Eyebrow>From five colors to a full system</Eyebrow>
          <h2
            id="ramps-heading"
            className="m-0 font-display text-[40px] leading-none font-normal tracking-[-0.5px] md:text-[64px] md:tracking-[-1px]"
          >
            Tints and <em>shades</em>
          </h2>
        </div>
        <p className="m-0 max-w-[380px] text-[15px] leading-[1.55] text-graphite">
          Every color stretched into nine steps, mixed toward white and toward
          black. The painting's own color sits at 500. Click any step to copy
          it.
        </p>
      </div>

      <div className="flex flex-col gap-6 md:gap-7">
        <div
          aria-hidden="true"
          className="hidden grid-cols-[160px_repeat(9,minmax(0,1fr))] gap-x-1.5 font-mono text-xs text-graphite md:grid"
        >
          <span />
          {RAMP_STEPS.map((step) => (
            <span key={step}>{step}</span>
          ))}
        </div>

        {colors.map((color) => (
          <div
            key={color.role}
            className="grid grid-cols-9 items-start gap-x-1 gap-y-3 md:grid-cols-[160px_repeat(9,minmax(0,1fr))] md:gap-x-1.5"
          >
            <span className="col-span-9 font-display text-xl md:col-span-1 md:pt-[18px] md:text-[22px]">
              {color.role}
            </span>
            {ramp(color.hex).map((cell) => {
              const value = formatColor(cell.hex, format);
              const key = `ramp-${color.role}-${cell.step}`;
              const isPainting = cell.step === 500;
              return (
                <button
                  key={cell.step}
                  type="button"
                  aria-label={`Copy ${color.role} ${cell.step}, ${value}`}
                  onClick={() =>
                    copy(
                      value,
                      `Copied ${slug(color.role)}-${cell.step}, ${value}.`,
                      key,
                    )
                  }
                  className="flex min-w-0 cursor-pointer flex-col gap-2 border-0 bg-transparent p-0 text-left text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                >
                  <span
                    className={`block h-14 md:h-[88px] ${
                      isPainting
                        ? "outline-2 outline-offset-2 outline-ink md:outline-offset-3"
                        : "shadow-[inset_0_0_0_1px_var(--hairline)]"
                    }`}
                    style={{ background: `#${cell.hex}` }}
                  />
                  <span
                    className={`hidden font-mono text-xs md:block ${
                      isPainting ? "font-semibold" : ""
                    }`}
                  >
                    {copiedKey === key ? "Copied" : value}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2.5 md:flex-row md:flex-wrap md:gap-3">
        <button
          type="button"
          className={buttonClass("secondary")}
          onClick={() =>
            copy(
              rampsToCss(colors, format),
              `Copied all ${total} steps as CSS variables.`,
              "ramps-css",
            )
          }
        >
          {copiedKey === "ramps-css"
            ? "Copied"
            : `Copy all ${total} as CSS variables`}
        </button>
        <button
          type="button"
          className={buttonClass("secondary")}
          onClick={() =>
            copy(
              rampsToTailwind(colors, format),
              `Copied all ${total} steps as a Tailwind theme.`,
              "ramps-tailwind",
            )
          }
        >
          {copiedKey === "ramps-tailwind" ? "Copied" : "Copy as Tailwind theme"}
        </button>
      </div>
    </section>
  );
};

export default TintsAndShades;
