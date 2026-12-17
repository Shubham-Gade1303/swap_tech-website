"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, Search, ChevronDown } from "lucide-react";
import { inView } from "motion/react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "../ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../ui/sheet";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { links, services, projects, faq } from "@/content/company";
import { Brand, Action } from "../shared";

const results = [
  ...links,
  ["Get a Quote", "/contact/"],
  ...services.map((s) => [
    s.title,
    s.id === "technology" ? "/#technology" : "/services/#" + s.id,
    s.summary,
  ]),
  ...projects.map((p) => [p.title, "/work/" + p.slug + "/", p.summary]),
  ...faq.map(([q], i) => [q, "/#question" + i]),
];
function Finder() {
  const [q, set] = useState("");
  const [open, toggle] = useState(false);
  const hits = results.filter((r) =>
    r.join(" ").toLowerCase().includes(q.toLowerCase().trim()),
  );
  return (
    <Dialog open={open} onOpenChange={toggle}>
      <DialogTrigger aria-label="Search" className="tool">
        <Search />
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Search Swap Tech</DialogTitle>
        <Input
          autoFocus
          className="h-11"
          type="search"
          aria-label="Search site"
          placeholder="Search services, projects or questions"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
        <div className="max-h-[50vh] overflow-auto grid">
          {hits.length ? (
            hits.map(([name, url]) => (
              <a
                className="p-3 hover:bg-muted"
                key={name}
                href={url}
                onClick={() => toggle(false)}
              >
                {name}
              </a>
            ))
          ) : (
            <p>No matches. Try “billing” or “website”.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
function useOffscreenPause() {
  useEffect(
    () =>
      inView("[data-animated]", (el) => {
        el.removeAttribute("data-away");
        return () => el.setAttribute("data-away", "");
      }),
    [],
  );
}
// Adaptation of the installed free Studio hero-section-01 navigation
export default function Navbar() {
  useOffscreenPause();
  const path = usePathname(),
    [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b">
      <div className="wrap flex items-center justify-between">
        <Brand />
        <NavigationMenu className="desktop">
          <NavigationMenuList>
            {links.map(([name, href]) => (
              <NavigationMenuItem key={href}>
                {name === "Services" ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger className="navlink inline-flex items-center gap-1">
                      Services <ChevronDown size={14} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {[
                        ["All services", href],
                        ...services.map((s) => [
                          s.title,
                          s.id === "technology"
                            ? "/#technology"
                            : "/services/#" + s.id,
                        ]),
                      ].map(([label, url]) => (
                        <DropdownMenuItem key={url} render={<a href={url} />}>
                          {label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <NavigationMenuLink
                    className="navlink"
                    aria-current={path === href ? "page" : undefined}
                    render={<a href={href} />}
                  >
                    {name}
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="tools flex items-center">
          <Finder />
          <button
            className="tool"
            aria-label="Toggle dark mode"
            onClick={() => {
              const dark = document.documentElement.classList.toggle("dark");
              try {
                localStorage.theme = dark ? "dark" : "light";
              } catch {}
            }}
          >
            <Moon className="dark:hidden" />
            <Sun className="hidden dark:block" />
          </button>
          <Action />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open navigation"
              className="tool hamburger"
            >
              <Menu />
            </SheetTrigger>
            <SheetContent className="p-6">
              <SheetTitle>Menu</SheetTitle>
              <nav>
                {[...links, ["Get a Quote", "/contact/"]].map(
                  ([name, href]) => (
                    <a
                      className="block py-4"
                      key={href}
                      href={href}
                      onClick={() => setOpen(false)}
                    >
                      {name}
                    </a>
                  ),
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
