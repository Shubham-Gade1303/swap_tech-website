import { company } from "@/content/company";
import { Intro } from "../shared";
export function About() {
  return (
    <>
      <Intro
        label={"About " + company.name}
        title="Built around your working day."
        text={company.description}
      />
      <section className="wrap section split">
        <h2>How we work</h2>
        <div>
          {[
            "Walk us through a sale, a stock update or a customer enquiry. We look for the steps that take up your time.",
            "We turn that workflow into a screen you can review, then agree on scope and a quote before development.",
            "We test the finished product on the devices you use and walk your team through the handover.",
          ].map((t, i) => (
            <div key={t}>
              <h3>
                {["01 · Understand", "02 · Design", "03 · Build and review"][i]}
              </h3>
              <p>{t}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
