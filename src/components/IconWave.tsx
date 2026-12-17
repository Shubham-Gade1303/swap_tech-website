import { ReceiptText } from "lucide-react";
const curve = "M26 98 C86 98 66 38 126 38 S184 120 240 120 S264 64 294 64";
export function IconWave() {
  return (
    <svg
      viewBox="0 0 320 164"
      className="graphic wave"
      aria-hidden
      data-animated
    >
      <path d={curve} fill="none" stroke="currentColor" strokeWidth="2" />
      {[3, 2, 1, 0].map((i) => (
        <g
          key={i}
          className="rider"
          style={{
            offsetPath: 'path("' + curve + '")',
            animationDelay: -1 + i * 0.085 + "s",
          }}
        >
          <circle
            r={i ? 5 - i : 22}
            opacity={i ? 1 - i * 0.22 : 1}
            fill="var(--blue)"
          />
          {!i && <ReceiptText x={-11} y={-11} size={22} color="white" />}
        </g>
      ))}
    </svg>
  );
}
