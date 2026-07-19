"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Menu, X } from "lucide-react";
import React from "react";
import { ThemeToggler } from "@/components/ui/theme-toggler";
import { cn } from "@/lib/utils";
import Icons from "@/components/global/icons";

const navLinks = [
  { name: "Features", href: "/#features" },
  { name: "About", href: "/about" },
];

const socialLinks = [
  { name: "Twitter", href: "https://x.com/rohitxdev", icon: Icons.x },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/rohitxcodes/",
    icon: Icons.linkedin,
  },
  { name: "GitHub", href: "https://github.com/zzzRohit", icon: Icons.github },
];

export const Navbar = () => {
  const [menuState, setMenuState] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <nav
        data-state={menuState && "active"}
        className="fixed z-20 w-full px-3 md:px-4"
      >
        <div
          className={cn(
            "mx-auto mt-3 max-w-6xl px-4 transition-all duration-300 ease-out lg:px-6",
            "rounded-2xl border border-white/10 bg-background/70 backdrop-blur-xl",
            "shadow-lg shadow-blue-950/10",
            isScrolled &&
              "mt-2 max-w-5xl bg-background/80 shadow-xl shadow-blue-950/15 border-white/15",
          )}
        >
          <div className="relative flex flex-wrap items-center justify-between gap-5 py-4 lg:flex-nowrap lg:gap-6">
            <div className="flex w-full items-center justify-between lg:w-auto">
              <Link
                href="/"
                aria-label="home"
                className="group flex items-center space-x-2.5 transition-opacity duration-300 hover:opacity-90"
              >
                <Logo />
              </Link>

              <button
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-2 block cursor-pointer rounded-lg p-2.5 transition-colors duration-200 hover:bg-white/5 lg:hidden"
              >
                <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-300 ease-out" />
                <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-300 ease-out" />
              </button>
            </div>

            <div className="bg-background/90 in-data-[state=active]:block lg:in-data-[state=active]:flex hidden w-full items-center rounded-2xl border border-white/10 p-5 shadow-2xl shadow-blue-950/20 lg:m-0 lg:flex lg:w-auto lg:flex-1 lg:justify-end lg:gap-5 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent z-10">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuState(false)}
                    className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="my-5 h-px w-full bg-white/10 lg:my-0 lg:h-6 lg:w-px" />

              <div className="flex items-center justify-between gap-3 lg:justify-end">
                <div className="flex items-center gap-1.5">
                  {socialLinks.map(({ name, href, icon: Icon }) => (
                    <Link
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      title={name}
                      className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-foreground"
                    >
                      <Icon className="size-4" />
                    </Link>
                  ))}
                </div>
                <ThemeToggler />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
