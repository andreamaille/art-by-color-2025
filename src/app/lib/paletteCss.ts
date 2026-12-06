import { type ColorFormat, formatColor } from "@/app/lib/colorFormats";
import { ramp } from "@/app/lib/ramps";

export const slug = (role: string) => role.toLowerCase().replace(/\s+/g, "-");

interface Named {
  role: string;
  hex: string;
}

/** `:root { --ground: ...; }`, one variable per palette role. */
export function toCssVariables(colors: Named[], format: ColorFormat) {
  const lines = colors.map(
    (c) => `  --${slug(c.role)}: ${formatColor(c.hex, format)};`,
  );
  return `:root {\n${lines.join("\n")}\n}`;
}

/** A Tailwind v4 `@theme` block, one color per palette role. */
export function toTailwindTheme(colors: Named[], format: ColorFormat) {
  const lines = colors.map(
    (c) => `  --color-${slug(c.role)}: ${formatColor(c.hex, format)};`,
  );
  return `@theme {\n${lines.join("\n")}\n}`;
}

/** Every color opened into nine steps: `--ground-100` ... `--ground-900`. */
export function rampsToCss(colors: Named[], format: ColorFormat) {
  const lines = colors.flatMap((c) =>
    ramp(c.hex).map(
      (s) => `  --${slug(c.role)}-${s.step}: ${formatColor(s.hex, format)};`,
    ),
  );
  return `:root {\n${lines.join("\n")}\n}`;
}

export function rampsToTailwind(colors: Named[], format: ColorFormat) {
  const lines = colors.flatMap((c) =>
    ramp(c.hex).map(
      (s) =>
        `  --color-${slug(c.role)}-${s.step}: ${formatColor(s.hex, format)};`,
    ),
  );
  return `@theme {\n${lines.join("\n")}\n}`;
}
