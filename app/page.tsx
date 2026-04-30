import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3D Painting — Modesto, CA",
};

const PHONE = "(209) 529-1648";
const PHONE_HREF = "tel:+12095291648";
const ADDRESS = "Modesto, CA";
const HOURS = "By appointment · Mon – Sat";
const MAPS_EMBED =
  "https://maps.google.com/maps?q=Modesto%2C%20CA&output=embed";

const services = [
  {
    n: "01",
    color: "var(--c1-cobalt)",
    title: "Interior Painting",
    body:
      "Whole-room and whole-house interior repaints. Patient prep, careful cut lines, even coverage across walls, ceilings, trim, and doors. We leave the space cleaner than we found it.",
    chips: ["Walls", "Ceilings", "Trim", "Doors"],
  },
  {
    n: "02",
    color: "var(--c3-coral)",
    title: "Exterior Painting",
    body:
      "Stucco, wood, and trim — prepped for Central Valley sun. We pressure-wash, scrape, prime where it matters, and finish with products built to hold against Modesto seasons.",
    chips: ["Stucco", "Siding", "Trim", "Eaves"],
  },
  {
    n: "03",
    color: "var(--c4-spruce)",
    title: "Color Consultation",
    body:
      "Picking a color from a 1×1 swatch is hard. We bring large-format samples, look at them in your light, and help you commit to something you'll still like in three years.",
    chips: ["Sampling", "On-site review", "Sheen guidance"],
  },
  {
    n: "04",
    color: "var(--c5-plum)",
    title: "Detail & Touch-Up",
    body:
      "Small jobs with the same standards as large ones — cabinet doors, accent walls, ceilings damaged by leaks. Honest pricing for honest scope.",
    chips: ["Cabinets", "Accent walls", "Repairs"],
  },
];

const principles = [
  {
    color: "var(--c1-cobalt)",
    title: "Prep is the job.",
    body: "Most of a clean finish is what happens before the first coat. Filling, sanding, masking, priming. We don't shortcut prep to land a price.",
  },
  {
    color: "var(--c2-saffron)",
    title: "Show up when we said.",
    body: "If we book a Tuesday, we're there Tuesday morning. If something changes, you hear it from us first — not as a no-show.",
  },
  {
    color: "var(--c3-coral)",
    title: "One crew, one finish.",
    body: "We don't sub the work out mid-project. The painter who started your house is the painter who finishes the trim on the last door.",
  },
];

const reviews = [
  {
    body:
      "Easy to work with from the first quote — they showed up on time, kept the place clean, and the finish on our cabinets looks better than I imagined.",
    context: "Cabinet refinish · Modesto",
    color: "var(--c1-cobalt)",
  },
  {
    body:
      "Quality painting at a fair price. They took the time to explain the prep work they were doing on our exterior and it shows two years later.",
    context: "Exterior repaint · Modesto",
    color: "var(--c3-coral)",
  },
  {
    body:
      "Professional, careful, and responsive. We had them back for a second project and would call them again.",
    context: "Repeat customer",
    color: "var(--c4-spruce)",
  },
];

const Mark = () => (
  <svg width="32" height="32" viewBox="0 0 60 60" aria-hidden="true">
    <rect x="6" y="6" width="38" height="38" fill="var(--c1-cobalt)" />
    <rect x="14" y="14" width="38" height="38" fill="var(--c3-coral)" />
    <rect x="22" y="22" width="38" height="38" fill="var(--c2-saffron)" />
  </svg>
);

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 22s7-7.6 7-13a7 7 0 1 0-14 0c0 5.4 7 13 7 13z" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
    <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
  </svg>
);

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Painter",
    name: "3D Painting",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2340 Martingale Ct",
      addressLocality: "Modesto",
      addressRegion: "CA",
      postalCode: "95356",
      addressCountry: "US",
    },
    telephone: PHONE,
    url: "https://3d-painting.vercel.app",
    priceRange: "$$",
    areaServed: "Modesto, CA",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "3",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-edge">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mark />
            <div className="leading-tight">
              <p className="font-display text-[20px] tracking-tight">3D Painting</p>
              <p className="text-[10.5px] uppercase tracking-[0.2em] text-ink-soft font-mono">
                Modesto, CA
              </p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-[12.5px] font-mono uppercase tracking-[0.14em]">
            <a href="#work" className="hover:text-cobalt">Work</a>
            <a href="#principles" className="hover:text-coral">Principles</a>
            <a href="#reviews" className="hover:text-spruce">Reviews</a>
            <a href="#contact" className="hover:text-plum">Contact</a>
          </nav>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-ink text-canvas px-4 py-2 text-[12px] font-mono tracking-[0.12em] uppercase hover:bg-cobalt"
          >
            <PhoneIcon /> {PHONE}
          </a>
        </div>
      </header>

      <section className="border-b border-edge bg-canvas relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 rise rise-1">
            <p className="font-mono uppercase tracking-[0.22em] text-[11px] text-ink-soft mb-7">
              Modesto · Interior + Exterior Painters
            </p>
            <h1 className="font-display text-[clamp(3.4rem,9.2vw,8.4rem)] leading-[0.92] tracking-[-0.02em] text-ink">
              <span className="depth-mark inline-block">3D</span>
              <br />
              <em className="italic font-normal text-ink-soft text-[clamp(1.8rem,4.5vw,3.6rem)]">
                isn&apos;t the dimension —
              </em>
              <br />
              <em className="italic font-normal text-ink text-[clamp(1.8rem,4.5vw,3.6rem)]">
                it&apos;s the standard.
              </em>
            </h1>

            <div className="mt-9 max-w-[56ch] text-[17px] leading-[1.55] text-ink-soft rise rise-2">
              <p>
                Three things every paint job has to be: <strong className="text-cobalt">prepped right</strong>,{" "}
                <strong className="text-coral">finished even</strong>, and{" "}
                <strong className="text-spruce">done when we said it would be</strong>. That&apos;s
                the work. That&apos;s the only thing we&apos;re selling.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 rise rise-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 bg-ink text-canvas px-6 py-4 font-mono uppercase tracking-[0.14em] text-[12px] hover:bg-cobalt"
              >
                Get a quote <ArrowRight />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-4 border border-ink/30 font-mono uppercase tracking-[0.14em] text-[12px] hover:border-coral hover:text-coral"
              >
                What we paint
              </a>
            </div>
          </div>

          {/* Color stack aside */}
          <aside className="lg:col-span-4 rise rise-4">
            <div className="bg-canvas-warm p-7 border border-edge">
              <p className="font-mono uppercase tracking-[0.22em] text-[10px] text-ink-soft mb-6">
                The crew · in 3 colors
              </p>

              <ul className="space-y-3.5">
                <li className="flex items-center gap-4">
                  <span
                    className="block w-12 h-12 shrink-0"
                    style={{ background: "var(--c1-cobalt)" }}
                    aria-hidden
                  />
                  <div>
                    <p className="font-display text-[18px] leading-tight">Prep</p>
                    <p className="text-[12px] text-ink-soft leading-snug">
                      Wash · scrape · sand · mask · prime
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <span
                    className="block w-12 h-12 shrink-0"
                    style={{ background: "var(--c3-coral)" }}
                    aria-hidden
                  />
                  <div>
                    <p className="font-display text-[18px] leading-tight">Paint</p>
                    <p className="text-[12px] text-ink-soft leading-snug">
                      Two coats. Even coverage. Cut lines that hold.
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <span
                    className="block w-12 h-12 shrink-0"
                    style={{ background: "var(--c4-spruce)" }}
                    aria-hidden
                  />
                  <div>
                    <p className="font-display text-[18px] leading-tight">Walk</p>
                    <p className="text-[12px] text-ink-soft leading-snug">
                      Punch list. Touch-up. You see what we see.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-7 pt-5 border-t border-edge">
                <div className="flex items-baseline justify-between mb-1">
                  <p className="font-display text-[2rem] leading-none">4.7<span className="text-coral">★</span></p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">3 reviews</p>
                </div>
                <p className="text-[11.5px] text-ink-soft leading-snug">
                  Modesto homeowners · Google verified
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* color band */}
        <div className="grid grid-cols-5 h-3">
          <div style={{ background: "var(--c1-cobalt)" }} />
          <div style={{ background: "var(--c2-saffron)" }} />
          <div style={{ background: "var(--c3-coral)" }} />
          <div style={{ background: "var(--c4-spruce)" }} />
          <div style={{ background: "var(--c5-plum)" }} />
        </div>
      </section>

      <section id="principles" className="bg-canvas-warm border-b border-edge">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <p className="font-mono uppercase tracking-[0.22em] text-[11px] text-ink-soft mb-6">
            How we work
          </p>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.0] tracking-[-0.02em] mb-14 max-w-[20ch]">
            <em className="italic">Three principles</em> we don&apos;t make exceptions to.
          </h2>

          <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
            {principles.map((p, i) => (
              <div key={i} className="border-t-4 pt-6" style={{ borderColor: p.color }}>
                <h3 className="font-display text-[1.7rem] leading-tight mb-4 text-ink">
                  {p.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-ink-soft max-w-[34ch]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="bg-canvas border-b border-edge">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="font-mono uppercase tracking-[0.22em] text-[11px] text-ink-soft mb-5">
                Work · Four lanes
              </p>
              <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.0] tracking-[-0.02em]">
                Residential painters,
                <br />
                <em className="italic text-coral">at every scale.</em>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-4 text-[15px] leading-[1.6] text-ink-soft">
              <p>
                We&apos;re a Modesto outfit. The work happens in homes — yours and your
                neighbors&apos;. Tell us what you&apos;re thinking, and we&apos;ll tell you
                what it actually takes.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-14">
            {services.map((s) => (
              <article key={s.n} className="group">
                <div className="flex items-center gap-5 mb-5">
                  <span
                    className="font-mono text-[11px] uppercase tracking-[0.2em] px-3 py-1.5 text-canvas"
                    style={{ background: s.color }}
                  >
                    {s.n}
                  </span>
                  <h3 className="font-display text-[1.85rem] leading-tight tracking-[-0.01em] flex-1">
                    {s.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.6] text-ink-soft max-w-[52ch]">
                  {s.body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-2">
                  {s.chips.map((c) => (
                    <li
                      key={c}
                      className="font-mono uppercase tracking-[0.14em] text-[10px] text-ink-soft px-2.5 py-1.5 border border-edge"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-ink text-canvas border-b border-ink">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <p className="lg:col-span-3 font-mono uppercase tracking-[0.22em] text-[11px] text-canvas/55">
              Reviews · 4.7 stars
            </p>
            <h2 className="lg:col-span-9 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] tracking-[-0.02em]">
              <em className="italic text-saffron">What Modesto homeowners</em> say
              after the crew packs up.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
              <figure
                key={i}
                className="bg-canvas text-ink p-7 border-t-4"
                style={{ borderColor: r.color }}
              >
                <div className="flex gap-1 text-[18px] leading-none mb-5" style={{ color: r.color }}>
                  {Array.from({ length: 5 }).map((_, k) => <span key={k}>★</span>)}
                </div>
                <blockquote className="font-display text-[1.2rem] leading-[1.4] mb-6">
                  &ldquo;{r.body}&rdquo;
                </blockquote>
                <figcaption className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-soft border-t border-edge pt-4">
                  {r.context}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-canvas">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 lg:py-24 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono uppercase tracking-[0.22em] text-[11px] text-ink-soft mb-6">
              Contact
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.98] tracking-[-0.02em] text-ink">
              Got a room,
              <br />
              a house,
              <br />
              <em className="italic text-cobalt">or a wall?</em>
            </h2>
            <p className="mt-7 text-[16px] leading-[1.6] text-ink-soft max-w-[42ch]">
              Quotes are free. Tell us what you&apos;re looking at and we&apos;ll come walk it.
            </p>

            <div className="mt-10 space-y-5 font-mono text-[13.5px]">
              <a href={PHONE_HREF} className="flex items-center gap-3 text-ink hover:text-cobalt">
                <PhoneIcon />
                <span className="tracking-[0.05em]">{PHONE}</span>
              </a>
              <p className="flex items-center gap-3 text-ink-soft">
                <PinIcon />
                <span className="tracking-[0.05em]">{ADDRESS}</span>
              </p>
              <p className="flex items-center gap-3 text-ink-soft">
                <ClockIcon />
                <span className="tracking-[0.05em]">{HOURS}</span>
              </p>
            </div>

            <div className="mt-10 grid grid-cols-5 gap-2">
              {[
                "var(--c1-cobalt)",
                "var(--c2-saffron)",
                "var(--c3-coral)",
                "var(--c4-spruce)",
                "var(--c5-plum)",
              ].map((c, i) => (
                <span
                  key={i}
                  className="block aspect-square"
                  style={{ background: c }}
                  aria-hidden
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
              House palette · cobalt · saffron · coral · spruce · plum
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-edge p-1.5 bg-canvas-warm">
              <iframe
                src={MAPS_EMBED}
                title="3D Painting service area · Modesto"
                width="100%"
                height="380"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-6 border border-edge p-7 bg-canvas-warm">
              <p className="font-mono uppercase tracking-[0.22em] text-[10px] text-ink-soft mb-3">
                Ready to paint?
              </p>
              <p className="font-display text-[1.6rem] leading-snug text-ink mb-5">
                Most quotes happen within a day. Most jobs start within a week.
              </p>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 bg-ink text-canvas px-5 py-3 font-mono uppercase tracking-[0.14em] text-[12px] hover:bg-coral"
              >
                <PhoneIcon /> Call {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-ink text-canvas border-t border-ink">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Mark />
            <div className="leading-tight">
              <p className="font-display text-[15px]">3D Painting</p>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-canvas/55">
                Modesto, CA · Residential Painters
              </p>
            </div>
          </div>
          <a href={PHONE_HREF} className="font-mono text-[11px] uppercase tracking-[0.16em] text-canvas/75 hover:text-saffron">
            {PHONE}
          </a>
        </div>
      </footer>
    </>
  );
}
