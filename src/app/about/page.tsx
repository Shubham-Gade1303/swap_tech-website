import { About } from "@/components/sections/Company";
import { CTA } from "@/components/shared";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "About",
  "/about/",
  "How we design business websites and software around daily workflows.",
);
export default function Page() {
  return (
    <>
      <About />
      <CTA />
    </>
  );
}
