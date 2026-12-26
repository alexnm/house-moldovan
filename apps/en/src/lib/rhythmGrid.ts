export interface RhythmCell<T> {
  item: T;
  /** Columns taken on the desktop grid. */
  span: 1 | 2;
}

/**
 * Desktop layout, by number of cards:
 * - `pair`: one or two cards, half the width each
 * - `trio`: one row split 4:3:3, the first card leads
 * - `list`: thirds, with double-width cards for rhythm
 */
export type RhythmLayout = "pair" | "trio" | "list";

type Row = (1 | 2)[];

const THREE: Row = [1, 1, 1];
const WIDE_LEFT: Row = [2, 1];
const WIDE_RIGHT: Row = [1, 2];

/** The wide card alternates left and right. */
const RHYTHM: Row[] = [WIDE_LEFT, THREE, WIDE_RIGHT, THREE];

/** Rows for a list. Follows RHYTHM, but swaps the last rows so none is part-empty. */
function listRows(count: number): Row[] {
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

export function rhythmLayout(count: number): RhythmLayout {
  if (count <= 2) return "pair";
  return count === 3 ? "trio" : "list";
}

export function buildRhythmCells<T>(list: T[]): RhythmCell<T>[] {
  if (rhythmLayout(list.length) !== "list")
    return list.map((item) => ({ item, span: 1 }));
  const spans = listRows(list.length).flat();
  return list.map((item, i) => ({ item, span: spans[i] ?? 1 }));
}
