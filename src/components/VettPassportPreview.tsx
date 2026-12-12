"use client";

import { useEffect, useState } from "react";
import { Check, Home, Lock, MapPin, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";

type PersonaId = "man" | "woman";

interface PersonaProfile {
  id: PersonaId;
  tabLabel: string;
  name: string;
  location: string;
  trustScore: number;
  badges: readonly string[];
  lockedBadgesLabel: string;
  avatarGradient: string;
  glowGradient: string;
  circles: readonly {
    icon: "pin" | "home" | "message" | "sparkles";
    iconClass: string;
    label: string;
  }[];
  lockedItems: readonly string[];
  reputation: string;
  vettedTier: string;
  status: string;
}

const PERSONAS: readonly PersonaProfile[] = [
  {
    id: "man",
    tabLabel: "For Man",
    name: "Aarav R., 27",
    location: "Metro City • Urban Hub",
    trustScore: 96,
    badges: ["AI Liveness", "Gov ID", "Privacy Shield"],
    lockedBadgesLabel: "+4 more",
    avatarGradient: "from-[#351458] to-[#7C3AED]",
    glowGradient: "from-primary/20 via-secondary/15 to-trust/20",
    circles: [
      {
        icon: "pin",
        iconClass: "text-rose-500",
        label: "City Tech & Startups",
      },
      {
        icon: "home",
        iconClass: "text-amber-500",
        label: "Verified Flatmates Hub",
      },
      {
        icon: "message",
        iconClass: "text-primary",
        label: "14 Mutual Connections",
      },
    ],
    lockedItems: ["Work & LinkedIn", "Direct Contact & Bio"],
    reputation: "+1,840",
    vettedTier: "Tier 1",
    status: "Active",
  },
  {
    id: "woman",
    tabLabel: "For Woman",
    name: "Meera K., 26",
    location: "Metro City • Design District",
    trustScore: 98,
    badges: ["AI Liveness", "Gov ID", "Safety Mode"],
    lockedBadgesLabel: "+5 more",
    avatarGradient: "from-[#67295F] to-[#C96A7B]",
    glowGradient: "from-tertiary/25 via-secondary/20 to-trust/20",
    circles: [
      {
        icon: "sparkles",
        iconClass: "text-tertiary",
        label: "Women Founders & Creatives",
      },
      {
        icon: "home",
        iconClass: "text-amber-500",
        label: "Vetted Women Flatmates",
      },
      {
        icon: "message",
        iconClass: "text-secondary dark:text-primary",
        label: "19 Mutual Connections",
      },
    ],
    lockedItems: ["Workplace & Socials", "Direct Contact & Photos"],
    reputation: "+2,120",
    vettedTier: "Tier 1",
    status: "Active",
  },
];

const AUTO_SWITCH_INTERVAL_MS = 4000;

function PersonaAvatar({ id }: { id: PersonaId }) {
  if (id === "woman") {
    return (
      <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden="true">
        {/* Flowing hair silhouette */}
        <path
          d="M18 32c0-10.5 6.2-17.5 14-17.5s14 7 14 17.5c0 4.5-.9 8.2-2.2 10.6-2.4-2.5-6.7-4-11.8-4s-9.4 1.5-11.8 4C18.9 40.2 18 36.5 18 32Z"
          fill="#FCE7F3"
          opacity="0.88"
        />
        <circle cx="32" cy="25" r="9.5" fill="#FDF2F8" />
        <path d="M15 58c0-9.8 7.6-16.5 17-16.5S49 48.2 49 58" fill="#FBCFE8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden="true">
      <circle cx="32" cy="24" r="11" fill="#F3E8FF" />
      <path d="M14 58c0-10.5 8-18 18-18s18 7.5 18 18" fill="#E9D5FF" />
    </svg>
  );
}

function CircleIcon({
  icon,
  className,
}: {
  icon: PersonaProfile["circles"][number]["icon"];
  className: string;
}) {
  const shared = `h-3.5 w-3.5 shrink-0 ${className}`;
  switch (icon) {
    case "pin":
      return <MapPin className={shared} aria-hidden="true" />;
    case "home":
      return <Home className={shared} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={shared} aria-hidden="true" />;
    case "message":
      return <MessageCircle className={shared} aria-hidden="true" />;
  }
}

export function VettPassportPreview() {
  const [activePersona, setActivePersona] = useState<PersonaId>("man");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActivePersona((prev) => (prev === "man" ? "woman" : "man"));
    }, AUTO_SWITCH_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activePersona]);

  const activeIndex = activePersona === "man" ? 0 : 1;
  const activeProfile = PERSONAS[activeIndex];

  return (
    <div
      className="lg:col-span-5 xl:col-span-4 flex flex-col items-center justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Animated Segmented Switcher: For Man / For Woman */}
      <div
        role="tablist"
        aria-label="Choose Vett Passport preview persona"
        className="relative mb-4 inline-grid grid-cols-2 rounded-full border border-primary/15 bg-white/90 dark:bg-surface/90 p-1 shadow-sm backdrop-blur-sm"
      >
        {/* Sliding active pill */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${activePersona === "man"
            ? "translate-x-0 bg-primary"
            : "translate-x-full bg-secondary"
            }`}
        />
        {PERSONAS.map((persona) => {
          const isSelected = activePersona === persona.id;
          return (
            <button
              key={persona.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`passport-panel-${persona.id}`}
              id={`passport-tab-${persona.id}`}
              onClick={() => setActivePersona(persona.id)}
              className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold tracking-wide transition-colors duration-200 cursor-pointer ${isSelected
                ? persona.id === "woman"
                  ? "text-secondary-foreground"
                  : "text-primary-foreground"
                : "text-foreground/65 hover:text-foreground"
                }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 ${isSelected
                  ? "bg-trust-bright scale-100"
                  : "bg-foreground/30 scale-75"
                  }`}
                aria-hidden="true"
              />
              {persona.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Phone Mockup Container with Ambient Persona Glow */}
      <div className="relative w-full max-w-[280px]">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-4 -z-10 rounded-[44px] bg-gradient-to-tr ${activeProfile.glowGradient} blur-2xl opacity-75 transition-all duration-700`}
        />

        <div
          className="relative w-full aspect-[9/18.5] rounded-[34px] border-[6px] border-[#14111D] dark:border-foreground/25 bg-gradient-to-br from-white via-[#FAF7FE] to-[#F1EAF9] dark:from-[#1B1626] dark:via-[#1F192E] dark:to-[#271F3A] shadow-2xl overflow-hidden flex flex-col justify-between pt-8 pb-4 px-4 select-none"
          aria-label="Vett Unified Trust Passport preview"
        >
          {/* Phone Notch */}
          <div
            className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[34%] h-3 rounded-full bg-[#14111D] dark:bg-black"
            aria-hidden="true"
          />

          {/* Top App Header (constant frame) */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold tracking-wider text-primary">
              VETT PASSPORT
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-trust/15 px-2.5 py-0.5 text-[10px] font-extrabold text-trust">
              <span className="h-1.5 w-1.5 rounded-full bg-trust-bright animate-pulse" aria-hidden="true" />
              LIVE HUMAN
            </span>
          </div>

          {/* Animated Dual-Persona Passport Stage */}
          <div className="grid grid-cols-1 grid-rows-1 flex-1 my-2.5 overflow-hidden">
            {PERSONAS.map((persona) => {
              const isActive = activePersona === persona.id;
              const inactiveTransform =
                persona.id === "man"
                  ? "-translate-x-6 scale-[0.96]"
                  : "translate-x-6 scale-[0.96]";

              return (
                <div
                  key={persona.id}
                  id={`passport-panel-${persona.id}`}
                  role="tabpanel"
                  aria-labelledby={`passport-tab-${persona.id}`}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive
                    ? "opacity-100 translate-x-0 scale-100 pointer-events-auto"
                    : `opacity-0 ${inactiveTransform} pointer-events-none`
                    }`}
                >
                  <div className="space-y-2">
                    {/* Profile & Score Card */}
                    <div className="rounded-2xl border border-primary/12 bg-white dark:bg-background/80 p-2.5 shadow-xs space-y-2">
                      <div className="flex items-center gap-2.5">
                        <div className="relative h-11 w-11 shrink-0">
                          <div
                            className={`h-full w-full rounded-full overflow-hidden bg-gradient-to-br ${persona.avatarGradient} border-2 border-primary/30 flex items-end justify-center`}
                          >
                            <PersonaAvatar id={persona.id} />
                          </div>
                          <span
                            className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-trust-bright border-2 border-white dark:border-background"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1 text-sm font-extrabold text-foreground truncate">
                            <span>{persona.name}</span>
                            <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                          </div>
                          <div className="text-xs text-foreground/60 truncate">
                            {persona.location}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-xl bg-surface px-2.5 py-1.5">
                        <span className="text-[10px] font-bold text-primary">Vett Trust Score</span>
                        <span className="text-sm font-extrabold text-trust">
                          {persona.trustScore} / 100
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1 text-[9px] font-bold text-primary">
                        {persona.badges.map((badge) => (
                          <span
                            key={badge}
                            className="inline-flex items-center gap-0.5 rounded bg-primary/8 px-2 py-0.5"
                          >
                            <Check className="h-2.5 w-2.5" aria-hidden="true" /> {badge}
                          </span>
                        ))}
                        <span className="inline-flex items-center gap-1 rounded border border-dashed border-primary/25 bg-surface/80 px-2 py-0.5 text-foreground/75">
                          <Lock className="h-2.5 w-2.5 text-primary/80" aria-hidden="true" />
                          {persona.lockedBadgesLabel}
                        </span>
                      </div>
                    </div>

                    {/* Active City Circles */}
                    <div className="rounded-2xl border border-primary/12 bg-white dark:bg-background/80 p-2.5 space-y-1.5">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-secondary dark:text-primary">
                        Active City Circles
                      </div>
                      {persona.circles.map((circle) => (
                        <div
                          key={circle.label}
                          className="flex items-center gap-2 text-xs font-semibold text-foreground/85"
                        >
                          <CircleIcon icon={circle.icon} className={circle.iconClass} />
                          <span className="truncate">{circle.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Locked Profile Vault */}
                    <div className="rounded-2xl border border-dashed border-primary/20 bg-white/75 dark:bg-background/60 p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-foreground/70">
                          <Lock className="h-2.5 w-2.5 text-primary" aria-hidden="true" />
                          Private Vault
                        </span>
                        <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-primary">
                          Locked
                        </span>
                      </div>
                      <div className="space-y-1">
                        {persona.lockedItems.map((item) => (
                          <div
                            key={item}
                            className="flex items-center justify-between gap-2 text-[11px] font-medium text-foreground/60"
                          >
                            <span className="truncate">{item}</span>
                            <span className="inline-flex items-center gap-1 shrink-0 rounded bg-surface px-1.5 py-0.5 text-[9px] font-bold text-foreground/55">
                              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                              Hidden
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Passport Stats */}
                  <div className="rounded-2xl border border-primary/12 bg-white dark:bg-background/80 p-2.5 shadow-xs flex items-center justify-between text-center">
                    <div className="flex-1 border-r border-primary/10">
                      <div className="text-[9px] font-bold uppercase text-foreground/55">
                        Reputation
                      </div>
                      <div className="text-xs font-extrabold text-primary">
                        {persona.reputation}
                      </div>
                    </div>
                    <div className="flex-1 border-r border-primary/10">
                      <div className="text-[9px] font-bold uppercase text-foreground/55">
                        Vetted
                      </div>
                      <div className="text-xs font-extrabold text-trust">
                        {persona.vettedTier}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-[9px] font-bold uppercase text-foreground/55">
                        Status
                      </div>
                      <div className="text-xs font-extrabold text-foreground">
                        {persona.status}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Caption Pill */}
      <div className="mt-3.5">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white dark:bg-surface px-3.5 py-1.5 text-xs font-extrabold text-primary shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-trust-bright animate-pulse" aria-hidden="true" />
          Unified Trust Passport • One Urban Identity
        </span>
      </div>
    </div>
  );
}
