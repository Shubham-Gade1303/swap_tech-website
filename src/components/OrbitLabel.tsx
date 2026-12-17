"use client";
import { useState, type ReactNode } from "react";
function label(target: EventTarget | null) {
  return target instanceof Element
    ? target.closest(".planet")?.getAttribute("aria-label")
    : null;
}
export default function OrbitLabel({ children }: { children: ReactNode }) {
  const [focus, setFocus] = useState<string | null>(),
    [hover, setHover] = useState<string | null>();
  return (
    <div
      onFocus={(e) => setFocus(label(e.target))}
      onBlur={() => setFocus(null)}
      onPointerOver={(e) => {
        if (e.pointerType !== "touch") setHover(label(e.target));
      }}
      onPointerLeave={() => setHover(null)}
      onClick={(e) => {
        if (e.target instanceof Element)
          e.target
            .closest<HTMLButtonElement>(".planet")
            ?.focus({ preventScroll: true });
      }}
    >
      {children}
      <div className="orbitName text-sm font-medium">
        {hover || focus || "Explore the stack"}
      </div>
    </div>
  );
}
