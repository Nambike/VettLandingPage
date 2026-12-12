"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { VettLogo } from "./VettLogo";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "/", label: "Closed Beta" },
  { href: "/manifesto", label: "Manifesto" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/15 border border-primary/15 transition-transform group-hover:scale-105">
              <VettLogo className="h-5 w-5" />
            </span>
            <span className="font-extrabold text-xl tracking-tight text-foreground">
              Vett
            </span>
          </Link>
        </div>

        {/* Mobile menu controls */}
        <div className="flex lg:hidden flex-1 justify-end items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="-m-2 inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-surface"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-x-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold leading-6 transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-foreground/75 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex lg:flex-1 items-center justify-end gap-x-4">
          <Link
            href="/#apply"
            className="rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-sm hover:opacity-90 transition-opacity"
          >
            Apply Now
          </Link>
          <ThemeToggle />
        </div>
      </nav>

      {/* Mobile menu panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background px-6 py-6 sm:max-w-sm border-l border-foreground/10">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="-m-1.5 p-1.5 flex items-center gap-2.5"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/15 border border-primary/15">
                  <VettLogo className="h-5 w-5" />
                </span>
                <span className="font-extrabold text-xl tracking-tight text-foreground">
                  Vett
                </span>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-foreground hover:bg-surface"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-foreground/10">
                <div className="space-y-2 py-6">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 hover:bg-surface ${
                          isActive ? "text-primary bg-surface/60" : "text-foreground"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
                <div className="py-6">
                  <Link
                    href="/#apply"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full rounded-full bg-primary px-4 py-3 text-center text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-sm hover:opacity-90 transition-opacity"
                  >
                    Apply for Closed Beta
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
