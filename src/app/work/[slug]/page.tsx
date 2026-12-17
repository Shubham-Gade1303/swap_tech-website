import { workUrl } from "@/content/company";
import { projects, service } from "@/content/company";
import { Preview } from "@/components/ProjectMarquee";
import { Action } from "@/components/shared";
import { notFound } from "next/navigation";
import { seo } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await lookup(props);
  return seo(
    p.title + (p.concept ? " concept" : ""),
    "/work/" + p.slug + "/",
    p.summary,
  );
}
export default async function Page(props: Props) {
  const p = await lookup(props);
  return (
    <section className="wrap section split items-center">
      <div>
        <strong>Concept · {service(p.category).title}</strong>
        <h1>{p.title}</h1>
        <p>
          {p.summary}. {p.detail}
        </p>
        <div className="actions">
          <Action
            href={"/contact/?service=" + p.category + "&project=" + p.slug}
          >
            Request a similar project
          </Action>
          <a href={workUrl} className="blue">
            All projects
          </a>
        </div>
      </div>
      <Preview p={p} />
    </section>
  );
}
