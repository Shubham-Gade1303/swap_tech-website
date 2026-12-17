import Image from "next/image";
import { company as c, links } from "@/content/company";
import { ArrowUpRight, Phone, Mail } from "lucide-react";
import { buttonVariants } from "./ui/button";
export function Brand() {
  return (
    <a className="brand" href={links[0][1]}>
      <Image width={35} height={35} src={c.logo} alt="" />
      {c.name}
    </a>
  );
}
export function Action({
  href = "/contact/",
  children = "Get a Quote",
  outline = false,
}: {
  href?: string;
  children?: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <a
      href={href}
      className={buttonVariants({
        className: outline ? "act outlineBtn" : "act",
      })}
    >
      {children}
      <ArrowUpRight />
    </a>
  );
}
export function Email() {
  return (
    <a
      className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
      href={"mailto:" + c.email}
    >
      <Mail size={17} />
      {c.email}
    </a>
  );
}
export function Call() {
  return (
    <a
      className="inline-flex gap-2 items-center font-semibold"
      href={"tel:" + c.phone.replaceAll(" ", "")}
    >
      <Phone size={17} />
      {c.phone}
    </a>
  );
}
export function Intro({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  return (
    <section className="wash">
      <div className="wrap section intro">
        <strong>{label}</strong>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="darkBand">
      <div className="wrap section flex flex-wrap items-center justify-between gap-8">
        <div>
          <h2>What would you like to build?</h2>
          <p>
            Talk to us about your business, your customers and your next
            project.
          </p>
        </div>
        <div className="actions">
          <Action>Start a project</Action>
          <Call />
        </div>
      </div>
    </section>
  );
}
