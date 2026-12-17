import { services } from "@/content/company";
import { TechnologyOrbit } from "../TechnologyOrbit";
import { IconWave } from "../IconWave";
import { CardStack, BrowserPreview } from "../CardStack";
import { AnimatedConnections } from "../AnimatedConnections";
import { ArrowUpRight } from "lucide-react";
const graphics = {
  technology: TechnologyOrbit,
  erp: CardStack,
  billing: IconWave,
  profile: BrowserPreview,
  cards: AnimatedConnections,
};
export function Services({ full = false }) {
  return (
    <section className="wrap section">
      {!full && (
        <>
          <strong>Our services</strong>
          <h2>Tools for your day-to-day work</h2>
        </>
      )}
      <div className="bento">
        {services.map((s) => {
          const Graphic = graphics[s.id as keyof typeof graphics];
          return (
            <article id={s.id} key={s.id}>
              <div>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                {full && <p>{s.detail}</p>}
                <a
                  className="blue inline-flex items-center gap-1 font-semibold text-sm"
                  href={
                    full ? "/contact/?service=" + s.id : "/services/#" + s.id
                  }
                >
                  {full ? "Request a quote" : "Learn more"}
                  <ArrowUpRight size={17} />
                </a>
              </div>
              <Graphic />
            </article>
          );
        })}
      </div>
    </section>
  );
}
