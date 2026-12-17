import { siInstagram, siYoutube } from "simple-icons";
import { company } from "@/content/company";

export function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-x-6">
      {(
        [
          [siYoutube, company.socials.youtube],
          [siInstagram, company.socials.instagram],
        ] as const
      ).map(([{ slug, title, path }, url]) => (
        <a
          key={slug}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline underline-offset-4"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={path} />
          </svg>
          {title}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}
