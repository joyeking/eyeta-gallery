import type { Space, Doorway, WallSegment } from "@/data/rooms";

/** Generates wall segments from axis-aligned room volumes, carving doorways out of shared walls. */
export function generateWalls(spaces: Space[], doorways: Doorway[]): WallSegment[] {
  const segments: WallSegment[] = [];
  const thickness = 0.18;

  for (const space of spaces) {
    const [x0, z0] = space.min;
    const [x1, z1] = space.max;
    const walls = [
      { side: "south" as const, axis: "x" as const, fixed: z0, from: x0, to: x1 },
      { side: "north" as const, axis: "x" as const, fixed: z1, from: x0, to: x1 },
      { side: "west" as const, axis: "z" as const, fixed: x0, from: z0, to: z1 },
      { side: "east" as const, axis: "z" as const, fixed: x1, from: z0, to: z1 },
    ];

    for (const wall of walls) {
      const cuts = doorways
        .filter((d) => d.between.includes(space.id))
        .map((d) => {
          const onXWall = Math.abs(d.at[0] - wall.fixed) < 0.01 && wall.axis === "z";
          const onZWall = Math.abs(d.at[1] - wall.fixed) < 0.01 && wall.axis === "x";
          return onXWall || onZWall ? { at: wall.axis === "x" ? d.at[0] : d.at[1], width: d.width } : null;
        })
        .filter((c): c is { at: number; width: number } => c !== null);

      const spans: Array<[number, number]> = [];
      let cursor = wall.from;
      for (const cut of cuts.sort((a, b) => a.at - b.at)) {
        const start = Math.max(wall.from, cut.at - cut.width / 2);
        const end = Math.min(wall.to, cut.at + cut.width / 2);
        if (start > cursor) spans.push([cursor, start]);
        cursor = Math.max(cursor, end);
      }
      if (cursor < wall.to) spans.push([cursor, wall.to]);

      for (const [a, b] of spans) {
        const length = b - a;
        if (length < 0.05) continue;
        segments.push({
          id: space.id + "-" + wall.side + "-" + a.toFixed(2),
          roomId: space.id,
          side: wall.side,
          x: wall.axis === "x" ? (a + b) / 2 : wall.fixed,
          z: wall.axis === "z" ? (a + b) / 2 : wall.fixed,
          width: wall.axis === "x" ? length : thickness,
          depth: wall.axis === "z" ? length : thickness,
          height: space.ceiling,
        });
      }
    }
  }
  return segments;
}

/** Converts the top-down plan (metres) to minimap SVG percentages. */
export function planBounds(spaces: Space[]) {
  const minX = Math.min(...spaces.map((s) => s.min[0]));
  const maxX = Math.max(...spaces.map((s) => s.max[0]));
  const minZ = Math.min(...spaces.map((s) => s.min[1]));
  const maxZ = Math.max(...spaces.map((s) => s.max[1]));
  return { minX, maxX, minZ, maxZ, w: maxX - minX, h: maxZ - minZ };
}