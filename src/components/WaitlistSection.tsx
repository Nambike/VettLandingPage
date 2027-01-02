"use client";

import { useState } from "react";
import { CheckCircle2, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { TurnstileWidget } from "@/components/TurnstileWidget";

const interestOptions = [
  "Real Dating",
  "City Circles & Forums",
  "IRL Events",
  "Flatmates & Classifieds",
];

const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

export function WaitlistSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [alreadyVerified, setAlreadyVerified] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);

  function toggleInterest(interest: string) {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (!gender) {
      setStatus("error");
      setErrorMessage("Please select a gender option to continue.");
      return;
    }

    if (!turnstileToken) {
      setStatus("error");
      setErrorMessage("Please complete the human verification check.");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          gender,
          interests: selectedInterests,
          message: note.trim(),
          turnstileToken,
        }),
      });

      if (response.ok) {
        const data = await response.json().catch(() => null);
        setAlreadyVerified(Boolean(data?.alreadyVerified));
        setStatus("success");
        setTurnstileToken("");
      } else {
        const data = await response.json().catch(() => null);
        setStatus("error");
        setErrorMessage(
          data?.error || "Unable to submit your application. Please try again."
        );
        setTurnstileToken("");
        setTurnstileResetSignal((prev) => prev + 1);
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error while submitting. Please try again.");
      setTurnstileToken("");
      setTurnstileResetSignal((prev) => prev + 1);
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setGender("");
    setSelectedInterests([]);
    setNote("");
    setAlreadyVerified(false);
    setErrorMessage("");
    setTurnstileToken("");
    setTurnstileResetSignal((prev) => prev + 1);
    setStatus("idle");
  }

  return (
    <section
      id="apply"
      className="relative border-t border-foreground/10 bg-surface/60 dark:bg-surface/40 py-16 sm:py-24 px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-trust/10 border border-trust/25 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-trust">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Closed Beta Application
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
            Apply to join your city’s verified circle.
          </h2>

          <p className="text-base sm:text-lg text-foreground/70 leading-relaxed">
            Closed Beta access is invite-only across cities. Submit your application below — you will receive a verification email to validate your entry.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Vetted Humans Only</h3>
                <p className="text-sm text-foreground/65">
                  AI Liveness and identity safeguards keep bots, spam, and fake accounts out.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-trust/10 text-trust">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Verify Your Application</h3>
                <p className="text-sm text-foreground/65">
                  After applying, check your inbox for a confirmation link from Vett to validate your entry.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-primary/15 bg-white dark:bg-background p-6 sm:p-10 shadow-xl">
            {status === "success" ? (
              <div className="py-8 text-center space-y-5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-trust/15 text-trust">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-foreground">
                    {alreadyVerified
                      ? "Your application has been updated"
                      : "Check your inbox to verify your application"}
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/70 max-w-md mx-auto">
                    {alreadyVerified ? (
                      <>
                        <span className="font-semibold text-foreground">{email}</span> is already verified, so we didn&apos;t send another verification email. Your latest details have been saved.
                      </>
                    ) : (
                      <>
                        We sent a verification link to <span className="font-semibold text-foreground">{email}</span>. Click <span className="font-semibold text-primary">Validate My Identity</span> in that email to complete your Closed Beta application.
                      </>
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center rounded-full border border-foreground/15 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground/80 hover:border-primary/40 hover:text-primary transition-colors"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="apply-name"
                      className="block text-sm font-semibold text-foreground mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="apply-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav R."
                      className="block w-full rounded-xl border border-foreground/15 bg-surface/40 dark:bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-email"
                      className="block text-sm font-semibold text-foreground mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="apply-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="block w-full rounded-xl border border-foreground/15 bg-surface/40 dark:bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-foreground mb-2">
                    Gender
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {genderOptions.map((option) => {
                      const active = gender === option.value;
                      return (
                        <label
                          key={option.value}
                          className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all ${
                            active
                              ? "border-primary bg-primary/10 text-primary ring-1 ring-primary/30"
                              : "border-foreground/15 bg-surface/30 text-foreground/75 hover:border-primary/40"
                          }`}
                        >
                          <input
                            type="radio"
                            name="gender"
                            value={option.value}
                            checked={active}
                            onChange={(e) => setGender(e.target.value)}
                            className="sr-only"
                          />
                          {option.label}
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-foreground mb-2">
                    What are you most excited for?{" "}
                    <span className="font-normal text-foreground/50">(Optional)</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((interest) => {
                      const selected = selectedInterests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => toggleInterest(interest)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                            selected
                              ? "border-trust bg-trust/15 text-trust"
                              : "border-foreground/15 bg-surface/40 text-foreground/70 hover:border-primary/40"
                          }`}
                        >
                          {selected ? "✓ " : "+ "}
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apply-note"
                    className="block text-sm font-semibold text-foreground mb-1.5"
                  >
                    Your City &amp; What You’re Looking For
                  </label>
                  <textarea
                    id="apply-note"
                    name="message"
                    rows={3}
                    required
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g., Your city — looking for verified flatmates, local startup circles, IRL events, and real dating."
                    className="block w-full rounded-xl border border-foreground/15 bg-surface/40 dark:bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <TurnstileWidget
                  onVerify={(token) => {
                    setTurnstileToken(token);
                    setErrorMessage("");
                    setStatus((prev) => (prev === "error" ? "idle" : prev));
                  }}
                  onExpire={() => setTurnstileToken("")}
                  onError={() => setTurnstileToken("")}
                  resetSignal={turnstileResetSignal}
                />

                {status === "error" && (
                  <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-3.5 py-2.5 text-sm font-medium text-red-600 dark:text-red-400">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading" || !turnstileToken}
                  className="w-full rounded-full bg-primary px-6 py-3.5 text-sm sm:text-base font-bold text-primary-foreground shadow-md hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {status === "loading" ? "Submitting application..." : "Apply for Closed Beta"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
