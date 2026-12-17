import Image from "next/image";
import { Bot, List } from "lucide-react";
import { company } from "@/content/company";
import { technologies, rings, type Technology } from "@/content/technologies";
import { Marquee } from "./ui/marquee";
import { Dialog, DialogTrigger, DialogTitle, DialogContent } from "./ui/dialog";
import OrbitLabel from "./OrbitLabel";

function Logo({ icon }: Technology) {
  if (icon === "bot") return <Bot aria-hidden color="#2563eb" />;
  if (typeof icon === "string")
    return (
      <Image
        loading="eager"
        width={30}
        height={30}
        alt=""
        src={icon}
        className={icon === "/openai.svg" ? "mono" : ""}
      />
    );
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={
        ["github", "apachekafka", "nextdotjs"].includes(icon.slug) ? "mono" : ""
      }
      fill={"#" + icon.hex}
    >
      <path d={icon.path} />
    </svg>
  );
}
export function Technologies() {
  return (
    <Marquee
      repeat={2}
      pauseOnHover
      data-animated
      className="technologies"
      aria-label="Technologies"
    >
      {technologies.map((t) => (
        <span key={t.name}>
          <Logo {...t} />
          {t.name}
        </span>
      ))}
    </Marquee>
  );
}
export function TechnologyOrbit() {
  return (
    <div className="techFeature">
      <OrbitLabel>
        <div className="orbit" data-animated>
          <div className="hub">
            <Image
              width={40}
              height={40}
              src={company.logo}
              alt={company.name}
            />
          </div>
          {rings.map((icons, i) => (
            <div key={i} className={i ? "track inner" : "track outer"}>
              {icons.map((t, j) => {
                const angle = ((j / icons.length) * 2 - 0.5) * Math.PI;
                return (
                  <button
                    type="button"
                    className="planet"
                    aria-label={t.name}
                    key={t.name}
                    style={{
                      left: 50 + 50 * Math.cos(angle) + "%",
                      top: 50 + 50 * Math.sin(angle) + "%",
                    }}
                  >
                    <Logo {...t} />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </OrbitLabel>
      <Dialog>
        <DialogTrigger className="blue inline-flex items-center gap-2 text-sm font-semibold min-h-10 cursor-pointer">
          <List size={16} />
          View all technologies
        </DialogTrigger>
        <DialogContent className="max-h-[85dvh] overflow-y-auto">
          <DialogTitle>Technologies</DialogTitle>
          {Array.from(new Set(technologies.map((t) => t.group))).map(
            (group) => (
              <div key={group}>
                <h3 className="text-base mb-3">{group}</h3>
                <ul className="techList grid grid-cols-2 gap-3 text-sm">
                  {technologies
                    .filter((t) => t.group === group)
                    .map((t) => (
                      <li className="flex gap-2 items-center" key={t.name}>
                        <Logo {...t} />
                        {t.name}
                      </li>
                    ))}
                </ul>
              </div>
            ),
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
