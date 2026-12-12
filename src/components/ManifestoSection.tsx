import Link from "next/link";

export function ManifestoSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="manifesto"
      className={`relative bg-primary flex flex-col items-center justify-center px-6 ${
        standalone ? "min-h-[calc(100dvh-4.5rem)] py-16 sm:py-24" : "min-h-[100dvh] py-16 sm:py-20"
      }`}
    >
      {!standalone && (
        <div className="absolute top-6 left-6 lg:left-8">
          <Link href="#hero" className="-m-1.5 p-1.5 flex items-center gap-x-2">
            <span className="sr-only">Back to top</span>
            <span className="font-extrabold text-2xl tracking-tight text-primary-foreground bg-primary-foreground/10 px-3 py-1 rounded-md border border-primary-foreground/20">
              Vett
            </span>
          </Link>
        </div>
      )}

      <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center text-primary-foreground">
        <h2 className="text-2xl font-bold tracking-tight sm:text-5xl mb-6 sm:mb-12">
          The Vett Trust Manifesto
        </h2>

        <div className="space-y-4 sm:space-y-8 text-base sm:text-2xl leading-relaxed text-primary-foreground/90 font-medium font-serif italic text-balance">
          <p>
            &ldquo;In a world where truth is easily obscured, Vett is the anchor.
            We believe that trust should not be a question—it should be a verifiable constant.&rdquo;
          </p>
          <p>
            &ldquo;Whether it&apos;s making real friends or finding your soulmate or just meeting new people without the sketchiness&rdquo;
            <br />
            <span className="not-italic mt-4 block text-lg sm:text-3xl">
              <b>Vett</b> provides the definitive registry where identity is absolute. <br />
              <b>Real</b> Recognize <b>Real</b>.
            </span>
          </p>
          <p>
            &ldquo;We do not just verify data; we help validate the human behind it.
            Join the network where transparency is the baseline and trust is the currency.&rdquo;
          </p>
        </div>

        <div className="mt-8 sm:mt-16 pt-8 sm:pt-16 border-t border-primary-foreground/20 space-y-6">
          <p className="text-xl sm:text-4xl font-extrabold uppercase tracking-widest text-primary-foreground">
            <span className="text-primary-foreground/50">Because,</span> <br className="sm:hidden" />
            Trust is not Bought,<br />
            It&apos;s Earned.
          </p>

          {standalone && (
            <div>
              <Link
                href="/#apply"
                className="inline-flex items-center justify-center rounded-full bg-primary-foreground px-6 py-3 text-sm font-bold text-primary shadow-sm hover:opacity-90 transition-opacity"
              >
                Apply for Closed Beta →
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
