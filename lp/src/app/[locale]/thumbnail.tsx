import type { ReactNode } from "react";

/** A sewing button. */
function Button({ color, r, x, y }: { color: string; r: number; x: number; y: number }): ReactNode {
  const hole = r * 0.24;

  return (
    <g>
      <circle cx={x} cy={y} fill={color} r={r} />
      <circle cx={x} cy={y} fill="#000" fillOpacity=".1" r={r * 0.74} />
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([dx = 0, dy = 0]) => (
        <circle
          cx={x + dx * hole}
          cy={y + dy * hole}
          fill={color === INDIGO ? CREAM : INDIGO}
          key={`${dx}${dy}`}
          r={r * 0.11}
        />
      ))}
    </g>
  );
}

const PINK = "#fcaecb";
const ROSE = "#f46199";
const CREAM = "#fffff0";
const INDIGO = "#262060";
const LILAC = "#b9aef5";
const MINT = "#9fdcc8";
const AMBER = "#ffc65c";

const SCENES = {
  /* One big button, sewn on. */
  sewing: (
    <>
      <rect fill={LILAC} height="90" width="160" />
      <Button color={CREAM} r={32} x={80} y={45} />
      <path d="M72.3 37.3 87.7 52.7M87.7 37.3 72.3 52.7" stroke={ROSE} strokeWidth="5" />
      <path d="M104 64 148 82" stroke={INDIGO} strokeLinecap="round" strokeWidth="3" />
    </>
  ),
  /* A tray of buttons, sorted by size. */
  tray: (
    <>
      <rect fill={MINT} height="90" width="160" />
      <Button color={ROSE} r={22} x={32} y={45} />
      <Button color={AMBER} r={17} x={75} y={45} />
      <Button color={CREAM} r={13} x={109} y={45} />
      <Button color={INDIGO} r={9} x={136} y={45} />
    </>
  ),
  /* A shirt placket. */
  shirt: (
    <>
      <rect fill={PINK} height="90" width="160" />
      <rect fill={CREAM} height="90" width="44" x="58" />
      <path
        d="M58 0v90M102 0v90"
        stroke={ROSE}
        strokeDasharray="5 4"
        strokeOpacity=".7"
        strokeWidth="1.5"
      />
      <Button color={INDIGO} r={10} x={80} y={16} />
      <Button color={INDIGO} r={10} x={80} y={45} />
      <Button color={INDIGO} r={10} x={80} y={74} />
    </>
  ),
  /* Spools of thread. */
  spools: (
    <>
      <rect fill={AMBER} height="90" width="160" />
      {[ROSE, INDIGO, "#3f9c86"].map((color, index) => (
        <g key={color} transform={`translate(${30 + index * 36} 20)`}>
          <rect fill={CREAM} height="7" rx="2" width="28" />
          <rect fill={color} height="36" width="20" x="4" y="7" />
          <path d="M4 15h20M4 23h20M4 31h20" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
          <rect fill={CREAM} height="7" rx="2" width="28" y="43" />
        </g>
      ))}
    </>
  ),
  /* A jar full of buttons. */
  jar: (
    <>
      <rect fill={INDIGO} height="90" width="160" />
      <rect fill={AMBER} height="10" rx="3" width="52" x="54" y="8" />
      <rect fill="#fff" fillOpacity=".18" height="64" rx="10" width="64" x="48" y="18" />
      <Button color={PINK} r={11} x={63} y={68} />
      <Button color={MINT} r={11} x={86} y={69} />
      <Button color={CREAM} r={9} x={101} y={54} />
      <Button color={ROSE} r={11} x={76} y={48} />
      <Button color={LILAC} r={8} x={58} y={46} />
    </>
  ),
  /* A coat with two rows of buttons. */
  coat: (
    <>
      <rect fill="#3f9c86" height="90" width="160" />
      <path d="M80 0 50 0 80 40 110 0Z" fill={CREAM} />
      <path d="M80 40v50" stroke={INDIGO} strokeOpacity=".4" strokeWidth="2" />
      {[50, 74].map((y) => (
        <g key={y}>
          <Button color={AMBER} r={9} x={60} y={y} />
          <Button color={AMBER} r={9} x={100} y={y} />
        </g>
      ))}
    </>
  ),
};

export type Scene = keyof typeof SCENES;

export function Thumbnail({ scene }: { scene: Scene }): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="block aspect-video w-full rounded-md sm:rounded-xl"
      viewBox="0 0 160 90"
    >
      {SCENES[scene]}
    </svg>
  );
}
