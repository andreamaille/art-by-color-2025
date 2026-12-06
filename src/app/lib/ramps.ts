import { mix } from "@/app/lib/colorFormats";

export const RAMP_STEPS = [
  100, 200, 300, 400, 500, 600, 700, 800, 900,
] as const;
export type RampStep = (typeof RAMP_STEPS)[number];

// Mixed toward white (100-400) and toward black (600-900). The painting's own
// color is 500.
const MIXES: Record<RampStep, [string, number] | null> = {
  100: ["FFFFFF", 0.8],
  200: ["FFFFFF", 0.6],
  300: ["FFFFFF", 0.4],
  400: ["FFFFFF", 0.2],
  500: null,
  600: ["000000", 0.2],
  700: ["000000", 0.4],
  800: ["000000", 0.6],
  900: ["000000", 0.75],
};

/** Nine steps for one color: hex without "#". */
export function ramp(hex: string): { step: RampStep; hex: string }[] {
  return RAMP_STEPS.map((step) => {
    const toward = MIXES[step];
    return { step, hex: toward ? mix(hex, toward[0], toward[1]) : hex };
  });
}
