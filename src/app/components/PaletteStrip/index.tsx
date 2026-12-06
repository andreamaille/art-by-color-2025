/** A row of equal swatches under an artwork: five for a palette, one as a fallback. */
const PaletteStrip = ({
  colors,
  loading = false,
}: {
  colors: string[];
  /** Pulsing grey placeholders while the real colors are on their way. */
  loading?: boolean;
}) => {
  const swatches = colors.map((color, i) => (
    <span
      // biome-ignore lint/suspicious/noArrayIndexKey: a palette can repeat a color
      key={`${color}-${i}`}
      className="h-6 flex-1 md:h-9"
      style={{ background: color }}
    />
  ));

  return loading ? (
    <span
      aria-hidden="true"
      className="mt-1 flex animate-pulse gap-1 motion-reduce:animate-none"
    >
      {swatches}
    </span>
  ) : (
    <span
      role="img"
      aria-label={colors.length === 1 ? "Dominant color" : "Palette"}
      className="mt-1 flex gap-1"
    >
      {swatches}
    </span>
  );
};

export default PaletteStrip;
