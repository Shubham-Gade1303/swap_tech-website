import { Gallery } from "@/components/sections/Gallery";
import { Intro, CTA } from "@/components/shared";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Our Work",
  "/work/",
  "Explore Swap Tech projects in pet care, education and EV charging.",
);
export default function Page() {
  return (
    <>
      <Intro
        title="Our work"
        label="Swap Tech portfolio"
        text="Explore our projects in pet care, education and EV charging, followed by design concepts. All previews are illustrations."
      />
      <Gallery />
      <CTA />
    </>
  );
}
