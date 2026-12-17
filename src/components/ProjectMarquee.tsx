import { workUrl } from "@/content/company";
import { projects } from "@/content/company";
import { Marquee } from "./ui/marquee";
import {
  Dog,
  GraduationCap,
  PlugZap,
  Workflow,
  ClipboardCheck,
  Bell,
  School,
  MapPin,
  Box,
  Layers,
  ShoppingBag,
  Leaf,
  Mountain,
  Shirt,
  Drill,
  UserRound,
} from "lucide-react";
type Project = (typeof projects)[number];
const marks: Record<string, typeof Layers> = {
  flow: Layers,
  ridge: Box,
  verdant: Leaf,
  loom: Shirt,
  bolt: Drill,
  north: Mountain,
  thread: ShoppingBag,
  link: UserRound,
};
const illustrations: Record<string, typeof Dog> = {
  "pet-grooming": Dog,
  "school-erp": GraduationCap,
  "school-automation": Workflow,
  "ev-charging-stations": PlugZap,
};
function ProjectArt({ p }: { p: Project }) {
  const Icon = illustrations[p.slug];
  return (
    <svg
      viewBox="0 0 440 270"
      className="preview"
      role="img"
      aria-label={p.title + " illustration"}
      fontFamily="Inter Variable,Arial"
      fill={p.color}
    >
      <rect width="440" height="270" fill="white" />
      <rect width="440" height="270" fill={p.color} opacity=".09" />
      <Icon x="24" y="22" size={26} color={p.color} fill="none" />
      <text x="60" y="43" fontSize="21" fontWeight="750">
        {p.title}
      </text>
      {p.slug === "pet-grooming" ? (
        <>
          <circle cx="325" cy="171" r="117" fill="#fac598" />
          <Dog
            x="239"
            y="84"
            size="166"
            color="#663521"
            fill="#fff7ea"
            strokeWidth={1.25}
          />
          <text
            x="26"
            y="118"
            fontSize="28"
            fontFamily="Georgia"
            fontWeight="bold"
          >
            Fresh coats.
            <tspan x="26" dy="34">
              Happy paws.
            </tspan>
          </text>
          <rect x="26" y="182" width="142" height="36" rx="18" fill={p.color} />
          <text x="47" y="205" fill="white" fontSize="14">
            Bath ? Trim ? Spa
          </text>
        </>
      ) : p.slug === "ev-charging-stations" ? (
        <>
          <path
            d="M0 86H440M95 74V270M282 74V270M0 238L440 111M0 141L242 270"
            stroke="white"
            strokeWidth="17"
          />
          <path
            d="M0 238L282 157V106"
            stroke={p.color}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
          {[
            [95, 211],
            [282, 106],
            [383, 183],
          ].map(([x, y]) => (
            <MapPin
              key={x}
              x={x - 21}
              y={y - 42}
              size={42}
              color={p.color}
              fill="white"
            />
          ))}
          <rect
            x="184"
            y="201"
            width="222"
            height="46"
            rx="12"
            fill={p.color}
          />
          <PlugZap x={198} y={212} size={24} color="white" />
          <text x="232" y="230" fontSize="16" fill="white">
            Find a charging point
          </text>
        </>
      ) : p.slug === "school-erp" ? (
        <>
          <rect x="23" y="72" width="394" height="176" rx="13" fill="white" />
          <text x="42" y="104" fontSize="16" fontWeight="700">
            School overview
          </text>
          {["Students", "Attendance", "Fees"].map((name, i) => (
            <g key={name} transform={"translate(" + (41 + 122 * i) + " 122)"}>
              <rect width="112" height="106" rx="9" opacity=".08" />
              <text x="9" y="23" fontSize="13">
                {name}
              </text>
              {[31, 46, 22, 54, 38, 61].map((v, j) => (
                <rect
                  key={j}
                  x={10 + j * 16}
                  y={96 - v + i * 6}
                  width="11"
                  height={v - i * 6}
                  rx="3"
                  opacity={j % 2 ? 0.6 : 1}
                />
              ))}
            </g>
          ))}
        </>
      ) : (
        <>
          <path
            d="M75 152H365"
            stroke={p.color}
            strokeWidth="3"
            strokeDasharray="6 5"
          />
          {[School, ClipboardCheck, Bell].map((Symbol, i) => (
            <g key={i} transform={"translate(" + (75 + i * 145) + " 152)"}>
              <circle r="48" fill="white" />
              <Symbol x={-22} y={-22} size={44} color={p.color} fill="none" />
              <text y="82" textAnchor="middle" fontSize="14" fontWeight="600">
                {["Class", "Attendance", "Notify parents"][i]}
              </text>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

export function Preview({ p }: { p: Project }) {
  const { slug, title, color } = p;
  if (!p.concept) return <ProjectArt p={p} />;
  const Mark = marks[slug];
  const site = ["north", "ridge", "loom"].includes(slug);
  const mountain = slug === "north",
    loom = slug === "loom";
  const bg = mountain ? "#c6e5f8" : loom ? "#f8e1e5" : "#f5e7d6";
  return (
    <svg
      viewBox="0 0 440 270"
      role="img"
      aria-label={title + " concept"}
      className="preview"
      fontFamily="Inter Variable,Arial"
      fontSize={10}
      fill="#19223b"
    >
      <rect width="440" height="270" fill={site ? bg : "#fbfcff"} />
      {site ? (
        <>
          <text x="25" y="35" fontSize="17" fontWeight="800">
            {title}
          </text>
          <text x="219" y="34">
            About　　　 Explore　　 Contact
          </text>
          <circle cx="390" cy="30" r="13" fill={color} />
          <path d="M385 30h10m-5-5 5 5-5 5" stroke="white" fill="none" />
          {mountain ? (
            <>
              <circle cx="328" cy="121" r="57" fill="#fff9d8" />
              <path
                d="M0 224 120 140 167 177 281 85 350 143 406 102 440 145V270H0"
                fill="#7dabc8"
              />
              <path
                d="M221 134 281 85 332 128 294 112 305 135 279 108 269 135 266 116"
                fill="white"
              />
              <path
                d="M0 230 96 188 187 215 358 137 440 189V270H0"
                fill="#386a89"
              />
              <path d="M0 207 194 249 440 174V270H0" fill="#143853" />
            </>
          ) : loom ? (
            <g transform="translate(312 157)">
              {Array.from({ length: 14 }, (_, i) => (
                <ellipse
                  key={i}
                  cy="-57"
                  rx="22"
                  ry="48"
                  transform={"rotate(" + (i * 360) / 14 + ")"}
                  fill={i % 2 ? "#b65758" : "#ee9273"}
                  stroke="#f8e1e5"
                />
              ))}
              <circle r="28" fill="#5f2540" />
            </g>
          ) : (
            <>
              <circle cx="331" cy="139" r="90" fill="#f1b18a" />
              <path d="M178 270V134L328 71 440 125V270" fill="#994226" />
              <path d="M178 270V134L328 71V270" fill="#c9663b" />
              <path
                d="M209 270V188L309 155V270M278 270V122L303 112V270"
                fill="#412922"
              />
              <path d="M249 270V201L401 163 440 175V270" fill="#f4c89e" />
              <path d="M262 270V211L391 178V270" fill="#674132" />
              {Array.from({ length: 12 }, (_, i) => (
                <path
                  key={i}
                  d={"M" + (266 + i * 11) + " " + (211 - i * 2.8) + "V270"}
                  stroke="#ce8655"
                  strokeWidth="4"
                />
              ))}
            </>
          )}
          <text
            x="24"
            y="102"
            fontSize="32"
            fontFamily="Georgia,serif"
            fill="#1e2830"
          >
            {mountain ? "Beyond the" : loom ? "Woven by" : "Spaces to"}
            <tspan x="24" dy="35">
              {mountain ? "ordinary." : loom ? "hand." : "live in."}
            </tspan>
          </text>
          <rect x="25" y="161" width="94" height="26" rx="13" fill="#1e2830" />
          <text x="40" y="178" fill="white">
            Explore now ↗
          </text>
        </>
      ) : (
        <>
          <rect
            width="98"
            height="270"
            fill={slug === "flow" ? "#172348" : color}
          />
          <Mark x={10} y={16} size={15} color="white" />
          <text x="30" y="27" fill="white" fontSize="9" fontWeight="700">
            {title}
          </text>
          {["Overview", "Products", "Orders", "Inventory", "Settings"].map(
            (t, i) => (
              <g key={t} transform={"translate(9 " + (51 + i * 29) + ")"}>
                <rect
                  width="81"
                  height="22"
                  rx="5"
                  fill="white"
                  opacity={i ? 0 : 0.22}
                />
                <rect
                  x="6"
                  y="7"
                  width="8"
                  height="8"
                  rx="2"
                  fill="none"
                  stroke="white"
                />
                <text x="22" y="15" fill="white" fontSize="8">
                  {t}
                </text>
              </g>
            ),
          )}
          <text x="115" y="34" fontSize="16" fontWeight="700">
            {slug === "flow"
              ? "Sales overview"
              : slug === "link"
                ? "My profile"
                : "Create invoice"}
          </text>
          <rect x="335" y="17" width="85" height="22" rx="6" fill={color} />
          <text x="351" y="31" fill="white">
            {slug === "link" ? "Save card" : "+ Add new"}
          </text>
          {slug === "flow" ? (
            <>
              {["Revenue", "Orders", "Stock"].map((t, i) => (
                <g key={t} transform={"translate(" + (115 + i * 104) + " 54)"}>
                  <rect
                    width="96"
                    height="56"
                    rx="7"
                    fill="white"
                    stroke="#dfe6f2"
                  />
                  <text x="9" y="17">
                    {t}
                  </text>
                  <text x="9" y="42" fontSize="17" fontWeight="700">
                    {["₹84,260", "1,248", "8,514"][i]}
                  </text>
                </g>
              ))}
              <rect
                x="115"
                y="123"
                width="303"
                height="131"
                rx="9"
                fill="white"
                stroke="#dfe6f2"
              />
              <text x="130" y="145" fontWeight="700">
                Sales activity
              </text>
              {[24, 38, 30, 53, 44, 66, 59, 80, 47, 54, 74, 85].map((h, i) => (
                <g key={i}>
                  <rect
                    x={133 + i * 23}
                    y={239 - h}
                    height={h}
                    width="14"
                    rx="3"
                    fill={color}
                  />
                  <rect
                    x={133 + i * 23}
                    y={239 - h}
                    height={h * 0.4}
                    width="14"
                    rx="2"
                    fill="#9eb5ff"
                  />
                </g>
              ))}
            </>
          ) : slug === "link" ? (
            <>
              <circle cx="262" cy="110" r="42" fill="#dceaff" />
              <UserRound x={238} y={86} size={48} color={color} />
              <text x="202" y="181" fontSize="17" fontWeight="700">
                Design specialist
              </text>
              <rect
                x="185"
                y="196"
                width="169"
                height="32"
                rx="10"
                fill={color}
              />
              <text x="229" y="216" fill="white">
                Share my profile
              </text>
            </>
          ) : (
            <>
              <text x="116" y="72">
                Product
              </text>
              <text x="307" y="72">
                Qty　　　 Amount
              </text>
              {(slug === "bolt"
                ? ["Hammer", "Power drill", "Pliers"]
                : slug === "verdant"
                  ? ["Cotton seeds", "Neem oil", "Compost"]
                  : ["Linen shirt", "Classic tee", "Denim jacket"]
              ).map((name, i) => (
                <g
                  key={name}
                  transform={"translate(115 " + (84 + i * 45) + ")"}
                >
                  <rect
                    width="303"
                    height="40"
                    rx="6"
                    fill="white"
                    stroke="#e2e8f0"
                  />
                  <rect
                    x="6"
                    y="5"
                    width="30"
                    height="30"
                    rx="5"
                    fill={color}
                    opacity=".12"
                  />
                  <Mark x={11} y={10} size={20} color={color} />
                  <text x="46" y="24" fontWeight="600">
                    {name}
                  </text>
                  <text x="195" y="24">
                    01　　　 ₹{[625, 480, 790][i]}
                  </text>
                </g>
              ))}
              <text x="302" y="242" fontWeight="700">
                Total　　 ₹1,895
              </text>
            </>
          )}
        </>
      )}
    </svg>
  );
}
export function ProjectMarquee() {
  return (
    <section aria-label="Project and concept previews">
      {[projects, [...projects.slice(4), ...projects.slice(0, 4)]].map(
        (row, i) => (
          <Marquee
            key={i}
            repeat={2}
            data-animated
            reverse={!!i}
            className={"film row" + i}
          >
            {row.map((p) => (
              <a key={p.slug} tabIndex={-1} href={"/work/" + p.slug + "/"}>
                <Preview p={p} />
              </a>
            ))}
          </Marquee>
        ),
      )}
      <div className="text-center py-6">
        <a className="blue font-semibold" href={workUrl}>
          View all projects ↗
        </a>
      </div>
    </section>
  );
}
