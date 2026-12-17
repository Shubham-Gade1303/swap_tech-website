import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
import "./motion.css";
import { company as c, links, live } from "@/content/company";
import Navbar from "@/components/layout/Navbar";
import { Brand, Call, Email } from "@/components/shared";
import { SocialLinks } from "@/components/SocialLinks";
export const metadata = {
  robots: { index: live, follow: live },
  icons: { icon: c.logo },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.classList.toggle('dark',localStorage.theme==='dark')}catch{}",
          }}
        />
        <a className="sr-only focus:not-sr-only" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <footer className="border-t">
          <div className="wrap flex flex-wrap justify-between items-center gap-7 py-12">
            <Brand />
            {[...links, ["Contact", "/contact/"]].map(([title, url]) => (
              <a key={url} href={url}>
                {title}
              </a>
            ))}
            <Call />
          </div>
          <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t py-6">
            © {new Date().getFullYear()} {c.name}
            <Email />
            <SocialLinks />
          </div>
        </footer>
      </body>
    </html>
  );
}
