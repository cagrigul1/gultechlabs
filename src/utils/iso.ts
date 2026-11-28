/**
 * True 2:1 Architectural Isometric Projection Helpers
 * Canvas space: 1000 x 620
 * Floor grid: u in [0, 8], v in [0, 8], z >= 0 (upwards)
 */

export const ISO_ORIGIN_X = 500;
export const ISO_ORIGIN_Y = 148;
export const TILE_W = 42;
export const TILE_H = 21;
export const Z_SCALE = 24;

export interface Point2D {
  x: number;
  y: number;
}

export function iso(u: number, v: number, z = 0): Point2D {
  return {
    x: Number((ISO_ORIGIN_X + (u - v) * TILE_W).toFixed(2)),
    y: Number((ISO_ORIGIN_Y + (u + v) * TILE_H - z * Z_SCALE).toFixed(2)),
  };
}

/** Inverse projection from floor (z=0) SVG coordinate back to (u, v) grid space */
export function screenToFloor(x: number, y: number): { u: number; v: number } {
  const dx = (x - ISO_ORIGIN_X) / TILE_W;
  const dy = (y - ISO_ORIGIN_Y) / TILE_H;
  return {
    u: (dx + dy) / 2,
    v: (dy - dx) / 2,
  };
}

export function pts(points: Point2D[]): string {
  return points.map((p) => `${p.x},${p.y}`).join(' ');
}

export interface IsoBoxFaces {
  top: string;
  left: string; // facing +v (front-left)
  right: string; // facing +u (front-right)
}

/**
 * Generates exact polygon point strings for an axis-aligned isometric box
 * spanning [u1, u2] x [v1, v2] x [z1, z2].
 */
export function isoBox(
  u1: number,
  v1: number,
  z1: number,
  u2: number,
  v2: number,
  z2: number
): IsoBoxFaces {
  // Top face (z = z2)
  const top = pts([
    iso(u1, v1, z2),
    iso(u2, v1, z2),
    iso(u2, v2, z2),
    iso(u1, v2, z2),
  ]);

  // Front-left face (v = v2)
  const left = pts([
    iso(u1, v2, z2),
    iso(u2, v2, z2),
    iso(u2, v2, z1),
    iso(u1, v2, z1),
  ]);

  // Front-right face (u = u2)
  const right = pts([
    iso(u2, v1, z2),
    iso(u2, v2, z2),
    iso(u2, v2, z1),
    iso(u2, v1, z1),
  ]);

  return { top, left, right };
}
