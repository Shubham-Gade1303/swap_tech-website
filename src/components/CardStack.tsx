import {
  ChartNoAxesCombined,
  Boxes,
  ShoppingBag,
  UserRound,
} from "lucide-react";
export function CardStack() {
  return (
    <div className="stack" data-animated aria-hidden>
      {[ChartNoAxesCombined, Boxes, ShoppingBag].map((Icon, i) => (
        <div
          key={i}
          className="slip"
          style={{ animationDelay: [0, -7, -3.5][i] + "s" }}
        >
          <b className="flex gap-2 items-center">
            <Icon size={20} />
            {["Sales", "Stock", "Orders"][i]}
          </b>
          <div className="flex items-end h-16 gap-2">
            {[30, 60, 40, 85, 65, 95, 55, 75].map((n, j) => (
              <i key={j} style={{ height: ((n + 20 * i) % 90) + 10 + "%" }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
export function BrowserPreview() {
  return (
    <div className="browser" data-animated aria-hidden>
      <b>● ● ●</b>
      <div>
        <UserRound />
        <span />
        <span />
      </div>
    </div>
  );
}
