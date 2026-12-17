import { Suspense } from "react";
import { Call, Email } from "@/components/shared";
import { SocialLinks } from "@/components/SocialLinks";
import Form from "@/components/Form";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Contact",
  "/contact/",
  "Prepare a project brief for Swap Tech or call us to discuss a quote.",
);
export default function Page() {
  return (
    <section className="wash">
      <div className="wrap section split">
        <div>
          <strong>Contact Swap Tech</strong>
          <h1>Start a project</h1>
          <p>
            Tell us what you need and preview your message. Nothing is sent from
            this page.
          </p>
          <div className="flex flex-col items-start gap-3 mb-2">
            <Call />
            <Email />
          </div>
          <SocialLinks />
        </div>
        <Suspense fallback={<p>Opening your brief…</p>}>
          <Form />
        </Suspense>
      </div>
    </section>
  );
}
