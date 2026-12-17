import { Phone, MessageCircle, QrCode, UserRound } from "lucide-react";
export function AnimatedConnections() {
  return (
    <svg viewBox="0 0 320 164" className="graphic" aria-hidden data-animated>
      {[Phone, MessageCircle, QrCode].map((Icon, i) => {
        const y = 28 + i * 54,
          d = "M94 82 C184 82 174 " + y + " 250 " + y;
        return (
          <g key={y}>
            <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" />
            <g
              className="beam"
              style={{
                offsetPath: 'path("' + d + '")',
                animationDelay: -i * 0.8 + "s",
              }}
            >
              <circle r="9" fill="var(--sky)" opacity=".2" />
              <circle r="4" fill="var(--blue)" />
            </g>
            <circle
              cx={250}
              cy={y}
              r={21}
              fill="var(--background)"
              stroke="currentColor"
            />
            <Icon x={240} y={y - 10} size={20} color="var(--link)" />
          </g>
        );
      })}
      <rect
        x="18"
        y="36"
        width="88"
        height="92"
        rx="13"
        stroke="currentColor"
        fill="var(--background)"
      />
      <UserRound x={47} y={51} size={30} color="var(--link)" />
      <path
        d="M36 97h52M46 109h32"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
