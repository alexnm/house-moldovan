export interface RhythmCell<T> {
  item: T;
  /** Columns taken on the desktop grid. */
  span: 1 | 2;
}

type Row = (1 | 2)[];

const THREE: Row = [1, 1, 1];
const WIDE_LEFT: Row = [2, 1];
const WIDE_RIGHT: Row = [1, 2];

/** List pages, three columns: the wide card alternates left and right. */
const RHYTHM: Row[] = [WIDE_LEFT, THREE, WIDE_RIGHT, THREE];

/**
 * Three-column rows for `count` cards. Follows RHYTHM, but swaps the last rows
 * where needed so none is part-empty (a lone card is the only exception).
 */
function rhythmRows(count: number): Row[] {
  if (count === 1) return [[2]];

  const rows: Row[] = [];
  let lastWide = WIDE_RIGHT;
  let left = count;

  while (left > 0) {
    let row = RHYTHM[rows.length % RHYTHM.length]!;
    const nextWide = lastWide === WIDE_LEFT ? WIDE_RIGHT : WIDE_LEFT;
    // Rows hold two or three cards; never leave a single card behind.
    if (left === 3) row = THREE;
    else if (left === 2 || left === 4) row = nextWide;

    if (row !== THREE) lastWide = row;
    rows.push(row);
    left -= row.length;
  }

  return rows;
}

/** Four-column rows: plain, with wide cards only where the last rows need them. */
function evenRows(count: number): Row[] {
  if (count === 1) return [[2]];

  const rows: Row[] = [];
  let left = count;

  while (left > 0) {
    if (left === 2) rows.push([2, 2]);
    else if (left === 3 || left === 5) rows.push([2, 1, 1]);
    else rows.push([1, 1, 1, 1]);
    left -= rows.at(-1)!.length;
  }

  return rows;
}

export function buildRhythmCells<T>(
  list: T[],
  columns: 3 | 4 = 3,
): RhythmCell<T>[] {
  const rows = columns === 4 ? evenRows(list.length) : rhythmRows(list.length);
  const spans = rows.flat();
  return list.map((item, i) => ({ item, span: spans[i] ?? 1 }));
}
