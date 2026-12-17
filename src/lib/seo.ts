import type { Metadata } from "next";
import { company as c, live } from "@/content/company";
export function seo(name: string, path: string, description: string): Metadata {
  const title = name + " | " + c.name,
    url = live ? c.url + path : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: c.name,
      type: "website",
      images: live ? [c.url + "/team.jpg"] : [],
    },
  };
}
