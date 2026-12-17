import { Intro, CTA } from "@/components/shared";
import { Services } from "@/components/sections/Services";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Services",
  "/services/",
  "Custom websites, ERP, shop billing, profiles and digital visiting cards.",
);
export default function Page() {
  return (
    <>
      <Intro
        title="Our services"
        label="Swap Tech"
        text="From your first website to a connected sales counter, choose a starting point that fits your business."
      />
      <Services full />
      <CTA />
    </>
  );
}
