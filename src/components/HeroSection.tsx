import { VettLogo } from "./VettLogo";
import { VettPassportPreview } from "./VettPassportPreview";
import { ArrowDown, ArrowRight } from "lucide-react";

const expectationPillars = [
  {
    step: "01 • Identity & Privacy",
    title: "AI Liveness + Granular Anonymity",
    accentClass: "text-primary",
  },
  {
    step: "02 • Civic & Social",
    title: "City/State Hubs & AI-Moderated Forums & Real Dating",
    accentClass: "text-secondary dark:text-primary",
  },
  {
    step: "03 • Everyday Utility",
    title: "Flatmates, Classifieds & IRL Events",
    accentClass: "text-trust",
  },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-background pt-10 pb-16 sm:pt-14 sm:pb-24 px-6 lg:px-8"
    >
      {/* Subtle decorative gradients */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-72"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[24deg] bg-gradient-to-tr from-primary to-trust opacity-15 sm:left-[calc(50%-24rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Top Announcement Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-primary-foreground shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-trust-bright opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-trust-bright" />
            </span>
            Closed Beta • Invite-Only
          </span>
          <span className="inline-flex items-center rounded-full bg-surface border border-primary/15 px-3.5 py-1.5 text-xs font-bold text-primary">
            Tier-1 &amp; Tier-2 Cities → Global
          </span>
        </div>

        {/* Main 12-Col Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 8 Cols: Brand, Headline, Core Promise, CTAs, and 3 Expectation Pillars */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col space-y-6">
            {/* Brand Lockup */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-white dark:bg-surface shadow-lg border border-primary/15 p-3 flex items-center justify-center shrink-0 text-[#351458] dark:text-primary">
                <VettLogo className="w-full h-full" />
              </div>
              <div>
                <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-primary leading-none">
                  Vett
                </div>
                <p className="text-[11px] sm:text-xs font-bold text-foreground/65 uppercase tracking-widest mt-1.5">
                  AI-Powered Safe Social Network Built on Real-World Communities
                </p>
              </div>
            </div>

            {/* Outcome-Focused Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-foreground leading-[1.15] text-balance">
              The Trust Layer for how we Socialize, Date and conduct Business.
            </h1>

            {/* The Core Promise Card */}
            <div className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-white via-surface to-surface-variant dark:from-surface dark:via-surface dark:to-surface-variant/70 p-5 sm:p-6 shadow-md">
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#351458] via-[#7C3AED] to-[#059669] dark:from-primary dark:via-secondary dark:to-trust-bright"
                aria-hidden="true"
              />
              <div className="pl-2 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-primary">
                    The Core Promise
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-trust/10 border border-trust/25 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-trust">
                    <span className="h-1.5 w-1.5 rounded-full bg-trust-bright" aria-hidden="true" />
                    Vetted Human Trust
                  </span>
                </div>

                <p className="text-sm sm:text-base font-bold text-foreground/75">
                  Vetted humans, not guesswork — shifting every connection from
                </p>

                <div className="flex flex-wrap items-center gap-2.5 text-base sm:text-xl font-extrabold tracking-tight">
                  <span className="rounded-xl border border-dashed border-primary/25 bg-primary/5 px-3 py-1.5 text-foreground/65">
                    I hope they are real
                  </span>
                  <span className="text-sm sm:text-base font-bold text-foreground/60">to</span>
                  <span className="rounded-xl border border-trust/30 bg-trust/10 px-3.5 py-1.5 text-trust shadow-xs">
                    I know they are real.
                  </span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm sm:text-base font-bold text-primary-foreground shadow-md hover:opacity-90 transition-all"
              >
                Apply for Closed Beta
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#manifesto"
                className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-surface/60 px-6 py-3.5 text-sm sm:text-base font-semibold text-foreground hover:border-primary/40 hover:text-primary transition-colors"
              >
                Read Manifesto
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* 3 Pillars — What Users Can Expect */}
            <div className="space-y-2.5 pt-2">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-foreground/55">
                Inside the Closed Beta
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {expectationPillars.map((pillar) => (
                  <div
                    key={pillar.step}
                    className="rounded-xl border border-primary/12 bg-white dark:bg-surface p-3.5 shadow-xs hover:border-primary/30 transition-colors"
                  >
                    <div className={`text-[10px] font-extrabold uppercase tracking-wider ${pillar.accentClass}`}>
                      {pillar.step}
                    </div>
                    <div className="mt-1 text-xs sm:text-[13px] font-bold text-foreground leading-snug">
                      {pillar.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Vett Passport Phone Preview (For Man / For Woman) */}
          <VettPassportPreview />
        </div>
      </div>
    </section>
  );
}
