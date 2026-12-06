export interface StudyCell {
  /** Index into the shares passed in. */
  index: number;
  /** 1-based grid lines, ready for `grid-area`. */
  rowStart: number;
  colStart: number;
  rowSpan: number;
  colSpan: number;
}

interface Item {
  index: number;
  share: number;
}

const sum = (items: Item[]) => items.reduce((total, i) => total + i.share, 0);

/**
 * Lays colors out as fields on a grid, each sized by its share of the canvas.
 * Pass shares largest first. A dominant color (30% or more) takes a full column
 * on its own; the rest are split in halves, alternating across and down, with
 * cell counts rounded to the grid. With the mock-up's 42/22/17/13/6 split this
 * reproduces its hand-drawn layout.
 */
export function layoutStudy(
  shares: number[],
  cols = 12,
  rows = 6,
): StudyCell[] {
  const cells: StudyCell[] = [];

  const place = (
    items: Item[],
    col: number,
    row: number,
    w: number,
    h: number,
    depth: number,
  ) => {
    if (items.length === 1) {
      cells.push({
        index: items[0].index,
        colStart: col,
        rowStart: row,
        colSpan: w,
        rowSpan: h,
      });
      return;
    }

    const total = sum(items);
    const soloFirst =
      depth === 0 && items.length >= 3 && items[0].share / total >= 0.3;
    const split = soloFirst ? 1 : Math.ceil(items.length / 2);
    const a = items.slice(0, split);
    const b = items.slice(split);
    // A group of several items needs room for each of them.
    const minA = a.length > 1 ? 2 : 1;
    const minB = b.length > 1 ? 2 : 1;

    // Cells are taller than wide, so cut across the physically longer side.
    let cutColumns = w * 3 >= h * 4;
    if ((cutColumns ? w : h) < minA + minB) cutColumns = !cutColumns;
    const length = cutColumns ? w : h;
    const sizeA = Math.min(
      length - minB,
      Math.max(minA, Math.round((length * sum(a)) / total)),
    );

    if (cutColumns) {
      place(a, col, row, sizeA, h, depth + 1);
      place(b, col + sizeA, row, w - sizeA, h, depth + 1);
    } else {
      place(a, col, row, w, sizeA, depth + 1);
      place(b, col, row + sizeA, w, h - sizeA, depth + 1);
    }
  };

  if (shares.length > 0) {
    place(
      shares.map((share, index) => ({ index, share })),
      1,
      1,
      cols,
      rows,
      0,
    );
  }
  return cells.sort((x, y) => x.index - y.index);
}
