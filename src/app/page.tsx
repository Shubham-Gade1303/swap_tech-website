import { workUrl } from "@/content/company";
import { CodeXml, ArrowRight, LayoutGrid } from "lucide-react";
import { company, faq } from "@/content/company";
import { Services } from "@/components/sections/Services";
import { ProjectMarquee } from "@/components/ProjectMarquee";
import { Technologies } from "@/components/TechnologyOrbit";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { CTA } from "@/components/shared";
import { seo } from "@/lib/seo";
export const metadata = seo(company.tagline, "/", company.description);
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="kicker">
            <CodeXml size={18} />
            {company.tagline}
          </div>
          <h1>
            Websites &amp; software
            <br />
            built for{" "}
            <span className="words" data-animated>
              {["your business.", "your shop.", "your team."].map((w, i) => (
                <span className="blue" key={w} aria-hidden={i !== 0}>
                  {w}
                </span>
              ))}
            </span>
          </h1>
          <p>{company.description}</p>
          <div className="actions justify-center">
            <a className="act" href="/contact/">
              Start a project <ArrowRight />
            </a>
            <a className="act outlineBtn" href={workUrl}>
              <LayoutGrid /> View our work
            </a>
          </div>
        </div>
      </section>
      <Technologies />
      <ProjectMarquee />
      <Services />
      <section id="faq" className="wrap section split border-t">
        <div>
          <strong>FAQ</strong>
          <h2>Frequently asked questions</h2>
        </div>
        <Accordion>
          {faq.map(([q, a], i) => (
            <AccordionItem id={"question" + i} key={q}>
              <AccordionTrigger className="text-base py-5">
                {q}
              </AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <CTA />
    </>
  );
}
