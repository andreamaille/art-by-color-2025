import Eyebrow from "@/app/components/Eyebrow";
import Headline from "@/app/components/Headline";
import { contrastRatio } from "@/app/lib/colorFormats";
import type { RoledColor } from "@/app/lib/paletteRoles";

interface PaletteInUseProps {
  title: string;
  artist: string | null;
  roles: RoledColor[];
}

/** WCAG 2.2 thresholds, in words a designer can act on. */
function verdict(ratio: number) {
  if (ratio >= 7) return "Body text, AAA";
  if (ratio >= 4.5) return "Body text, AA";
  if (ratio >= 3) return "Large text and shapes";
  return "Decoration only";
}

const PAPER = "FFFFFF";
const INK = "141413";

// Sizes inside the example cards use container units (cqw) so each one scales
// with its card, from a phone-width slide to a desktop column.
const card = "@container relative aspect-[3/4] overflow-hidden";
const slide = "m-0 flex min-w-0 snap-center flex-col gap-3.5";
const caption = "flex justify-between gap-3 text-sm";

/** A made-up studio name from the artwork's last word, e.g. "Studio Lilies". */
function studioWord(title: string) {
  const word =
    title
      .split(/\s+/)
      .at(-1)
      ?.replace(/[^\p{L}]/gu, "") ?? "";
  return word.length >= 3 ? word : "Verde";
}

const PaletteInUse = ({ title, artist, roles }: PaletteInUseProps) => {
  const hex = (role: string) => roles.find((r) => r.role === role)?.hex;
  const ground = hex("Ground") ?? "000000";
  const text = hex("Text") ?? "FFFFFF";
  const feature = hex("Feature") ?? text;
  const support1 = hex("Support 1");
  const support2 = hex("Support 2");
  // A palette with fewer than five colors borrows from the ones it has.
  const s1 = support1 ?? ground;
  const s2 = support2 ?? feature;

  // Text on an example background: Text or Ground if either reads at 4.5:1.
  // If neither does, fall back to paper or ink, as the design system says.
  const readableOn = (background: string) =>
    [text, ground].find((c) => contrastRatio(c, background) >= 4.5) ??
    [PAPER, INK].reduce((best, c) =>
      contrastRatio(c, background) > contrastRatio(best, background) ? c : best,
    );

  // Feature is used for small accents on Ground. Keep it only if it reads there.
  const accentOn = (background: string) =>
    contrastRatio(feature, background) >= 3 ? feature : readableOn(background);

  const brand = studioWord(title);
  const pairs = [
    { name: "Text on Ground", fg: text, bg: ground },
    { name: "Ground on Feature", fg: ground, bg: feature },
    ...(support1
      ? [
          { name: "Text on Support 1", fg: text, bg: support1 },
          { name: "Feature on Support 1", fg: feature, bg: support1 },
        ]
      : []),
    ...(support2
      ? [{ name: "Support 2 on Ground", fg: support2, bg: ground }]
      : []),
  ].map((pair) => ({ ...pair, ratio: contrastRatio(pair.fg, pair.bg) }));

  return (
    <section
      aria-labelledby="in-use"
      className="flex flex-col gap-5 border-t border-ink pt-6 pb-16 md:gap-10 md:pt-8 md:pb-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="flex max-w-[720px] flex-col gap-3">
          <Eyebrow>Try it before you take it</Eyebrow>
          <h2
            id="in-use"
            className="m-0 font-display text-[40px] leading-none font-normal tracking-[-0.5px] md:text-[64px] md:tracking-[-1px]"
          >
            The palette <em>in use</em>
          </h2>
        </div>
        <p className="m-0 max-w-[380px] text-[15px] leading-[1.55] text-graphite">
          Six quick layouts built only from these five colors. Each one notes
          which color it uses as the ground.
        </p>
      </div>

      <div className="-mx-4 grid snap-x snap-mandatory auto-cols-[82%] grid-flow-col gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:auto-cols-auto md:grid-flow-row md:grid-cols-3 md:gap-x-8 md:gap-y-14 md:overflow-visible md:px-0 md:pb-0">
        {/* Poster */}
        <figure className={slide}>
          <div
            aria-hidden="true"
            className={card}
            style={{ background: `#${s1}`, color: `#${readableOn(s1)}` }}
          >
            <div
              className="absolute top-[11.5cqw] right-[-14cqw] size-[62cqw] rounded-full"
              style={{ background: `#${s2}` }}
            />
            <div
              className="absolute right-0 bottom-[29cqw] left-0 h-[4.3cqw]"
              style={{ background: `#${feature}` }}
            />
            <div className="absolute top-[6.7cqw] left-[6.7cqw] text-[max(10px,2.9cqw)] font-semibold tracking-[1.6px] uppercase">
              {artist ?? "Art Institute of Chicago"}
            </div>
            <div className="absolute bottom-[5.8cqw] left-[5.8cqw] line-clamp-3 max-w-[85%] font-display text-[10cqw] leading-[0.95]">
              <Headline title={title} />
            </div>
          </div>
          <figcaption className={caption}>
            <span>Poster</span>
            <span className="text-graphite">
              Ground: {support1 ? "Support 1" : "Ground"}
            </span>
          </figcaption>
        </figure>

        {/* Book cover */}
        <figure className={slide}>
          <div
            aria-hidden="true"
            className={`${card} flex items-center justify-center`}
            style={{ background: `#${text}` }}
          >
            <div
              className="box-border flex aspect-[2/3] w-[62%] flex-col p-[5.3cqw]"
              style={{
                background: `#${ground}`,
                color: `#${readableOn(ground)}`,
                boxShadow: `4.3cqw 4.3cqw 0 #${s2}`,
              }}
            >
              <span
                className="text-[max(8px,2.4cqw)] font-semibold tracking-[1.6px] uppercase"
                style={{ color: `#${accentOn(ground)}` }}
              >
                Essays on painting
              </span>
              <span className="mt-auto font-display text-[9.6cqw] leading-[0.95]">
                The <em>sound</em> of color
              </span>
              <span
                className="my-[3.8cqw] mb-[2.9cqw] block h-[1.4cqw]"
                style={{ background: `#${feature}` }}
              />
              <span className="text-[max(9px,2.6cqw)]">M. Alvarez</span>
            </div>
          </div>
          <figcaption className={caption}>
            <span>Book cover</span>
            <span className="text-graphite">Ground: Text</span>
          </figcaption>
        </figure>

        {/* Landing page */}
        <figure className={slide}>
          <div
            aria-hidden="true"
            className={`${card} flex flex-col`}
            style={{ background: `#${text}`, color: `#${readableOn(text)}` }}
          >
            <div
              className="flex items-center justify-between border-b px-[5.3cqw] py-[4.3cqw] text-[max(9px,2.9cqw)] font-semibold"
              style={{ borderColor: `#${s2}` }}
            >
              <span className="font-display text-[4.3cqw] font-normal">
                Studio {brand}
              </span>
              <span>Work · About · Contact</span>
            </div>
            <div className="flex flex-1 flex-col justify-end gap-[3.8cqw] px-[5.3cqw] py-[6.7cqw]">
              <div className="font-display text-[10.5cqw] leading-none">
                Quiet rooms, <em>bright</em> ideas.
              </div>
              <div className="text-[max(10px,3.4cqw)] leading-normal">
                A small interiors studio working in color and light.
              </div>
              <span
                className="self-start rounded-full px-[4.8cqw] py-[2.9cqw] text-[max(10px,3.1cqw)] font-semibold"
                style={{ background: `#${s1}`, color: `#${readableOn(s1)}` }}
              >
                Book a visit
              </span>
            </div>
            <div className="flex h-[15cqw]">
              <span className="flex-[2]" style={{ background: `#${ground}` }} />
              <span className="flex-1" style={{ background: `#${s2}` }} />
              <span className="flex-1" style={{ background: `#${feature}` }} />
            </div>
          </div>
          <figcaption className={caption}>
            <span>Landing page</span>
            <span className="text-graphite">Ground: Text</span>
          </figcaption>
        </figure>

        {/* Business cards */}
        <figure className={slide}>
          <div aria-hidden="true" className={`${card} bg-[#ECEAE4]`}>
            <div
              className="absolute top-[16%] left-[12%] box-border flex aspect-[7/4] w-[72%] -rotate-6 flex-col justify-between p-[4.8cqw]"
              style={{
                background: `#${feature}`,
                color: `#${readableOn(feature)}`,
              }}
            >
              <span className="font-display text-[5.3cqw]">
                Studio <em>{brand}</em>
              </span>
              <span className="text-[max(8px,2.4cqw)] font-semibold tracking-[1.2px] uppercase">
                Interiors · Santa Fe
              </span>
            </div>
            <div
              className="absolute top-1/2 left-[18%] box-border flex aspect-[7/4] w-[72%] rotate-3 flex-col justify-between p-[4.8cqw] shadow-[0_10px_24px_rgba(20,20,19,0.18)]"
              style={{
                background: `#${ground}`,
                color: `#${readableOn(ground)}`,
              }}
            >
              <span className="text-[max(9px,3.1cqw)] leading-normal">
                {artist ?? "Anonymous"}
                <br />
                <span style={{ color: `#${accentOn(ground)}` }}>Artist</span>
              </span>
              <span className="flex gap-[1cqw]">
                {[s1, s2, feature].map((c, i) => (
                  <span
                    // biome-ignore lint/suspicious/noArrayIndexKey: colors can repeat
                    key={`${c}-${i}`}
                    className="h-[1.4cqw] w-[4.3cqw]"
                    style={{ background: `#${c}` }}
                  />
                ))}
              </span>
            </div>
          </div>
          <figcaption className={caption}>
            <span>Business cards</span>
            <span className="text-graphite">Ground: Feature, Ground</span>
          </figcaption>
        </figure>

        {/* Pattern */}
        <figure className={slide}>
          <div
            aria-hidden="true"
            className="aspect-[3/4]"
            style={{
              backgroundColor: `#${ground}`,
              backgroundImage: [
                `radial-gradient(circle at 0 100%, #${s2} 0 22%, transparent 22.5%)`,
                `radial-gradient(circle at 100% 100%, #${s1} 0 34%, transparent 34.5%)`,
                `radial-gradient(circle at 50% 0, #${feature} 0 18%, transparent 18.5%)`,
                `linear-gradient(#${ground} 0 70%, #${text} 70% 76%, #${ground} 76%)`,
              ].join(", "),
              backgroundSize: "25% 18.75%",
            }}
          />
          <figcaption className={caption}>
            <span>Pattern</span>
            <span className="text-graphite">Ground: Ground</span>
          </figcaption>
        </figure>

        {/* Text pairs */}
        <figure className={slide}>
          <div className="box-border flex flex-1 flex-col border border-hairline bg-paper p-6 md:aspect-[3/4] md:flex-none">
            <Eyebrow className="pb-4">Pairs and contrast</Eyebrow>
            <ul className="m-0 flex list-none flex-col p-0">
              {pairs.map((pair) => (
                <li
                  key={pair.name}
                  className="flex items-center gap-2.5 border-t border-hairline py-3 md:gap-3.5 md:py-3.5"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-10 flex-none items-center justify-center font-display text-xl md:h-10 md:w-14"
                    style={{ background: `#${pair.bg}`, color: `#${pair.fg}` }}
                  >
                    Aa
                  </span>
                  <span className="min-w-0 flex-1 text-[13px] leading-[1.35] md:text-sm">
                    {pair.name}
                    <br />
                    <span className="text-[13px] text-graphite">
                      {verdict(pair.ratio)}
                    </span>
                  </span>
                  <span className="font-mono text-sm font-medium md:text-[15px]">
                    {pair.ratio.toFixed(1)}:1
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className={caption}>
            <span>Text pairs</span>
            <span className="text-graphite">WCAG 2.2 ratios</span>
          </figcaption>
        </figure>
      </div>

      <p className="m-0 text-[13px] text-graphite md:hidden">
        Swipe for more layouts and the contrast pairs.
      </p>
    </section>
  );
};

export default PaletteInUse;
