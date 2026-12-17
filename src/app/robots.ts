import { company, live } from "@/content/company";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: live ? company.url + "/sitemap.xml" : undefined,
  };
}
