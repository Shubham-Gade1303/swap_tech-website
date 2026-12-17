import { links, company, live, projects } from "@/content/company";
export const dynamic = "force-static";
export default function sitemap() {
  return live
    ? [
        ...links.map((l) => l[1]).filter((p) => !p.includes("#")),
        "/contact/",
        ...projects.map((p) => "/work/" + p.slug + "/"),
      ].map((p) => ({ url: company.url + p }))
    : [];
}
