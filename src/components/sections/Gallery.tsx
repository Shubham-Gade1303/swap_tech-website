"use client";
import { useState } from "react";
import { services, projects } from "@/content/company";
import { Preview } from "../ProjectMarquee";
export function Gallery() {
  const [current, set] = useState("");
  return (
    <section className="wrap section">
      <div className="flex flex-wrap gap-2">
        {[{ id: "", title: "All projects" }, ...services].map((s) => (
          <button
            className="filterBtn"
            key={s.id}
            aria-pressed={s.id === current}
            onClick={() => set(s.id)}
          >
            {s.title}
          </button>
        ))}
      </div>
      <div
        aria-live="polite"
        className="grid gap-8 mt-10 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects
          .filter((p) => !current || p.category === current)
          .map((p) => (
            <a key={p.slug} href={"/work/" + p.slug + "/"}>
              <Preview p={p} />
              <div className="blue mt-5 mb-1 text-sm font-semibold">
                {p.concept ? "Design concept" : "Swap Tech project"}
              </div>
              <h3>{p.title} ↗</h3>
              <p>{p.summary}</p>
            </a>
          ))}
      </div>
    </section>
  );
}
