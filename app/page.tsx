import NavBar from "./components/NavBar";
import FAQAccordion from "./components/FAQAccordion";

const services = [
  {
    title: "General Repairs",
    desc: "Doors that stick, hinges that squeak, handles that wobble. Every small repair that's been on your list — handled in one visit.",
    icon: "🔧",
  },
  {
    title: "Plumbing Fixes",
    desc: "Leaky faucets, running toilets, slow drains, and pipe sweating. Addressed quickly before small drips become expensive damage.",
    icon: "💧",
  },
  {
    title: "Drywall & Patching",
    desc: "Holes from doorknobs, cracks from settling, water damage patches. Smooth, primed, and ready to paint — often same day.",
    icon: "🏠",
  },
  {
    title: "Painting & Touch-Ups",
    desc: "Scuffed walls, trim touch-ups, door repaints. Clean cuts, no drips, and a finish that looks intentional.",
    icon: "🖌",
  },
  {
    title: "Electrical Basics",
    desc: "Outlet replacements, switch fixes, light fixture swaps, and ceiling fan installation. All work by a knowledgeable, careful hand.",
    icon: "⚡",
  },
  {
    title: "Furniture Assembly",
    desc: "IKEA, Wayfair, Amazon — whatever arrived in a flat box. Assembled correctly, all hardware accounted for, no leftover pieces.",
    icon: "🪑",
  },
  {
    title: "Caulking & Weatherproofing",
    desc: "Bathtub seams, window frames, door gaps. Fresh caulk keeps water out and your home's energy where it belongs.",
    icon: "🪟",
  },
  {
    title: "TV & Shelf Mounting",
    desc: "Studs found, anchors set, level confirmed. Your TV or shelving goes up right the first time — no guessing.",
    icon: "📺",
  },
];

const testimonials = [
  {
    name: "Priya M.",
    location: "Streetsville, Mississauga",
    text: "Called at 9 PM on a Sunday with a burst pipe under my sink. Rayaz was here by 10:30 and had it sorted in under an hour. That's the kind of service that earns loyalty.",
    rating: 5,
  },
  {
    name: "James T.",
    location: "Port Credit",
    text: "Fixed three things I'd been putting off for months — the bathroom door, a loose towel bar, and a ceiling fan that wobbled. Two hours, done right, fair price.",
    rating: 5,
  },
  {
    name: "Sandra K.",
    location: "Cooksville",
    text: "Honest about what needed doing and what didn't. Didn't try to upsell me or invent problems. Just fixed what was broken and left my place cleaner than he found it.",
    rating: 5,
  },
  {
    name: "David O.",
    location: "Erin Mills",
    text: "Assembled my daughter's entire bedroom set — bed frame, dresser, desk, bookshelf. Patient, careful, and everything's been solid for months. Highly recommend.",
    rating: 5,
  },
  {
    name: "Maria L.",
    location: "Meadowvale",
    text: "My landlord wasn't responding and I had a safety concern with a loose outlet. Rayaz came that afternoon, fixed it, and explained exactly what the issue was. Peace of mind restored.",
    rating: 5,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Call or Text Anytime",
    desc: "Reach Rayaz directly at 647-461-7779 — day, evening, or middle of the night. No voicemail maze, no call centre. A real person who knows the work.",
  },
  {
    step: "02",
    title: "Describe the Problem",
    desc: "Explain what's wrong in plain language. Rayaz asks the right questions to show up prepared with the right tools and parts — minimizing back-and-forth.",
  },
  {
    step: "03",
    title: "Get an Honest Quote",
    desc: "You'll hear a straightforward price before any work starts. No hourly ambiguity, no end-of-job surprise. What's quoted is what you pay.",
  },
  {
    step: "04",
    title: "Same-Day or Next-Day Arrival",
    desc: "Most jobs are handled the same day you call. For larger scopes, a next-morning slot is typically available. You won't wait a week.",
  },
  {
    step: "05",
    title: "Work Done Right",
    desc: "Rayaz handles the job with care, respect for your home, and attention to detail. Surfaces protected, cleanup done, every time.",
  },
  {
    step: "06",
    title: "Confirm You're Satisfied",
    desc: "Before leaving, Rayaz walks you through the work. If something needs adjusting, it gets adjusted — right then, not later.",
  },
];

const faqs = [
  {
    q: "Are you really available 24/7?",
    a: "Yes. Rayaz takes calls day and evening, and for genuine emergencies — burst pipes, safety hazards, lockouts — he's reachable at night too. That number (647-461-7779) goes directly to him.",
  },
  {
    q: "How quickly can you come?",
    a: "Most calls result in a same-day visit. If you call in the morning, expect afternoon. Evening calls are typically handled first thing the next day unless it's urgent.",
  },
  {
    q: "What areas do you serve?",
    a: "Handy Deen serves all of Mississauga including Streetsville, Port Credit, Cooksville, Erin Mills, Meadowvale, and surrounding areas. Call to confirm availability in your neighbourhood.",
  },
  {
    q: "Do you charge for estimates?",
    a: "For straightforward jobs, the quote is free. For larger assessments that require significant time on-site, a small trip fee may apply — this is always communicated before arrival.",
  },
  {
    q: "Can you handle multiple tasks in one visit?",
    a: "Absolutely — and that's often the most cost-effective way to work. List everything that needs attention and Rayaz will assess what can be knocked out in a single visit.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Rayaz carries general liability insurance for handyman work. For tasks requiring a licensed trade professional, he'll tell you clearly and can connect you with the right person.",
  },
  {
    q: "Do you work on weekends and holidays?",
    a: "Yes. Weekends are just another workday. For statutory holidays, availability depends on the nature of the job — emergencies are always taken.",
  },
  {
    q: "What if I'm not satisfied with the work?",
    a: "Rayaz stands behind every job. If something isn't right, he'll come back and make it right at no additional cost. That's the simple promise.",
  },
];

const standards = [
  "Transparent quotes before any work starts",
  "Punctual arrivals — your time is respected",
  "Worksite protected and left clean",
  "Direct communication — no middlemen",
  "Honest about scope — no invented problems",
  "Available 24/7 including weekends",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Handy Deen Simple Solutions",
  description:
    "Reliable handyman services in Mississauga available 24/7 for same-day repairs, plumbing, drywall, painting, electrical basics, furniture assembly, and more.",
  telephone: "+1-647-461-7779",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mississauga",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  areaServed: {
    "@type": "City",
    name: "Mississauga",
  },
  openingHours: "Mo-Su 00:00-24:00",
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "5",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavBar />
      <main className="pt-[72px]">

        {/* ── HERO — Centered typographic, 24/7 as primary differentiator ── */}
        <section className="min-h-[92dvh] flex flex-col items-center justify-center text-center px-6 py-24">
          {/* 24/7 availability badge — pulse animation for delight */}
          <div className="reveal reveal-fade mb-8 flex items-center justify-center">
            <span
              className="avail-pulse inline-flex items-center gap-2 px-4 py-2 text-xs font-body uppercase tracking-widest font-semibold"
              style={{
                background: "var(--accent)",
                color: "var(--bg)",
                borderRadius: "2px",
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: "var(--gold)" }}
                aria-hidden="true"
              />
              Available 24/7 · Same-Day Service
            </span>
          </div>

          <h1
            className="reveal font-display font-800 leading-tight mb-6 delay-1"
            style={{
              fontSize: "clamp(2.6rem, 7vw, 5.5rem)",
              color: "var(--fg)",
              maxWidth: "16ch",
              lineHeight: "1.08",
            }}
          >
            The Handyman Who{" "}
            <em style={{ color: "var(--accent)", fontStyle: "italic" }}>
              Picks Up the Phone
            </em>
          </h1>

          <p
            className="reveal font-body text-lg leading-relaxed mb-10 delay-2"
            style={{ color: "var(--muted)", maxWidth: "44ch" }}
          >
            Rayaz Deen handles repairs across Mississauga — day, evening, and weekend. No
            waiting a week. No voicemail. Just reliable work, honest prices, and a handyman
            who shows up when you actually need one.
          </p>

          <div className="reveal flex flex-col sm:flex-row items-center gap-4 delay-3">
            <a
              href="tel:6474617779"
              className="btn-press px-8 py-4 font-body font-semibold text-base transition-all duration-200"
              style={{
                background: "var(--accent)",
                color: "var(--bg)",
                borderRadius: "2px",
              }}
            >
              Call 647-461-7779
            </a>
            <a
              href="#services"
              className="px-8 py-4 font-body font-semibold text-base border transition-all duration-200"
              style={{
                borderColor: "var(--border)",
                color: "var(--fg)",
                borderRadius: "2px",
              }}
            >
              See Services
            </a>
          </div>

          {/* Social proof strip */}
          <div className="reveal flex flex-wrap items-center justify-center gap-6 mt-16 delay-4">
            {[
              { label: "24/7", sub: "Availability" },
              { label: "Same Day", sub: "Response" },
              { label: "5★", sub: "Rated" },
              { label: "Mississauga", sub: "Based" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="font-display font-700 text-2xl"
                  style={{ color: "var(--accent)" }}
                >
                  {stat.label}
                </div>
                <div
                  className="text-xs font-body uppercase tracking-widest"
                  style={{ color: "var(--muted)" }}
                >
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SERVICES — 8-card grid ── */}
        <section
          id="services"
          className="py-24 px-6"
          style={{ background: "var(--surface)" }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-14">
              <span
                className="text-xs font-body uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                What We Fix
              </span>
              <h2
                className="font-display font-700 mt-2"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "var(--fg)" }}
              >
                Services Across Mississauga
              </h2>
              <p
                className="font-body text-base leading-relaxed mt-3"
                style={{ color: "var(--muted)", maxWidth: "50ch" }}
              >
                From a single leaky faucet to a full punch-list of repairs — Handy Deen
                handles it all in one visit, one call.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {services.map((svc, i) => (
                <div
                  key={svc.title}
                  className="reveal p-6 border flex flex-col gap-3 transition-all duration-200"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--bg)",
                    borderRadius: "2px",
                    animationDelay: `${i * 0.06}s`,
                  }}
                >
                  <span className="text-2xl" aria-hidden="true">{svc.icon}</span>
                  <h3
                    className="font-display font-600 text-base"
                    style={{ color: "var(--fg)" }}
                  >
                    {svc.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    {svc.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT — editorial split ── */}
        <section id="about" className="py-24 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            {/* Left — large serif display text */}
            <div>
              <span
                className="text-xs font-body uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                About the Business
              </span>
              <h2
                className="font-display font-700 mt-3 mb-6 leading-tight"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--fg)" }}
              >
                <em style={{ color: "var(--accent)", fontStyle: "italic" }}>Simple</em>{" "}
                is the point.
              </h2>
              <p
                className="font-body text-base leading-relaxed mb-5"
                style={{ color: "var(--muted)" }}
              >
                Rayaz Sammy Deen started Handy Deen Simple Solutions because he kept
                hearing the same frustration: contractors who don&apos;t call back, handymen
                who overpromise and underdeliver, repairs that need to be redone two months
                later.
              </p>
              <p
                className="font-body text-base leading-relaxed mb-5"
                style={{ color: "var(--muted)" }}
              >
                His answer was simple: be available, be honest, and do the work right.
                That philosophy — available 24/7, transparent pricing, no upselling — is
                the foundation of every job he takes.
              </p>
              <p
                className="font-body text-base leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                Operating out of Mississauga, Rayaz serves homeowners, tenants, and small
                landlords throughout the city. The jobs vary. The standard doesn&apos;t.
              </p>
            </div>

            {/* Right — value pillars */}
            <div className="flex flex-col gap-5">
              {[
                {
                  title: "24/7 Availability",
                  desc: "Emergencies don't wait for business hours. Neither does Rayaz. The phone number you call reaches him directly, any hour.",
                  gold: true,
                },
                {
                  title: "Straight Pricing",
                  desc: "You hear the price before work begins. No open-ended hourly billing, no end-of-job sticker shock. The quote is the cost.",
                  gold: false,
                },
                {
                  title: "Genuine Care",
                  desc: "Your home is treated with respect. Surfaces protected, cleanup done without asking, and the job done to a standard Rayaz would accept in his own house.",
                  gold: false,
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-5 border"
                  style={{
                    borderColor: pillar.gold ? "var(--gold)" : "var(--border)",
                    background: pillar.gold
                      ? "oklch(96% 0.02 70 / 0.3)"
                      : "var(--surface)",
                    borderRadius: "2px",
                  }}
                >
                  <h3
                    className="font-display font-600 text-base mb-2"
                    style={{ color: pillar.gold ? "var(--accent)" : "var(--fg)" }}
                  >
                    {pillar.gold && (
                      <span
                        className="inline-block w-2 h-2 rounded-full mr-2"
                        style={{ background: "var(--gold)" }}
                        aria-hidden="true"
                      />
                    )}
                    {pillar.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section
          id="process"
          className="py-24 px-6"
          style={{ background: "var(--surface)" }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-14">
              <span
                className="text-xs font-body uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                How It Works
              </span>
              <h2
                className="font-display font-700 mt-2"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "var(--fg)" }}
              >
                From Call to Complete
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {processSteps.map((step, i) => (
                <div
                  key={step.step}
                  className="reveal flex flex-col gap-3"
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  <span
                    className="font-display font-800 text-4xl leading-none"
                    style={{ color: "var(--border)" }}
                  >
                    {step.step}
                  </span>
                  <h3
                    className="font-display font-600 text-lg"
                    style={{ color: "var(--fg)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-14">
              <span
                className="text-xs font-body uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                What Clients Say
              </span>
              <h2
                className="font-display font-700 mt-2"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "var(--fg)" }}
              >
                Mississauga Homeowners Trust Handy Deen
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <div
                  key={t.name}
                  className="reveal p-6 border flex flex-col gap-4"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                    borderRadius: "2px",
                    animationDelay: `${i * 0.07}s`,
                  }}
                >
                  <div
                    className="flex gap-0.5"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <svg
                        key={j}
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        style={{ color: "var(--gold)" }}
                        aria-hidden="true"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p
                    className="font-body text-sm leading-relaxed flex-1"
                    style={{ color: "var(--fg)" }}
                  >
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div>
                    <p
                      className="font-body font-600 text-sm"
                      style={{ color: "var(--fg)" }}
                    >
                      {t.name}
                    </p>
                    <p
                      className="font-body text-xs"
                      style={{ color: "var(--muted)" }}
                    >
                      {t.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── STANDARDS BAND — dark oxblood ── */}
        <section
          className="py-20 px-6"
          style={{ background: "var(--accent)" }}
        >
          <div className="max-w-6xl mx-auto">
            <h2
              className="font-display font-700 text-center mb-12"
              style={{
                fontSize: "clamp(1.6rem, 4vw, 2.8rem)",
                color: "var(--bg)",
                lineHeight: "1.15",
              }}
            >
              Every Job. Every Time.
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {standards.map((s) => (
                <div
                  key={s}
                  className="flex items-start gap-3"
                >
                  <span
                    className="mt-0.5 flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full"
                    style={{ background: "oklch(97% 0.008 50 / 0.15)" }}
                    aria-hidden="true"
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      style={{ color: "var(--gold)" }}
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "oklch(97% 0.008 50 / 0.85)" }}
                  >
                    {s}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12">
              <span
                className="text-xs font-body uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                Common Questions
              </span>
              <h2
                className="font-display font-700 mt-2"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "var(--fg)" }}
              >
                Straight Answers
              </h2>
            </div>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section
          id="contact"
          className="py-24 px-6"
          style={{ background: "var(--surface)" }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-start">
              {/* Left — call card */}
              <div>
                <span
                  className="text-xs font-body uppercase tracking-widest"
                  style={{ color: "var(--accent)" }}
                >
                  Get in Touch
                </span>
                <h2
                  className="font-display font-700 mt-2 mb-6 leading-tight"
                  style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "var(--fg)" }}
                >
                  Ready When You Are — Including Right Now
                </h2>
                <p
                  className="font-body text-base leading-relaxed mb-8"
                  style={{ color: "var(--muted)" }}
                >
                  The fastest way to book is a call or text. Rayaz answers directly —
                  no voicemail system, no dispatching. Describe the job and you&apos;ll
                  have a time and price in minutes.
                </p>

                <div className="flex flex-col gap-4">
                  <a
                    href="tel:6474617779"
                    className="btn-press flex items-center justify-center gap-3 py-5 font-body font-semibold text-lg transition-all duration-200"
                    style={{
                      background: "var(--accent)",
                      color: "var(--bg)",
                      borderRadius: "2px",
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
                    </svg>
                    Call 647-461-7779
                  </a>
                  <a
                    href="sms:6474617779"
                    className="btn-press flex items-center justify-center gap-3 py-5 font-body font-semibold text-base border transition-all duration-200"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--fg)",
                      borderRadius: "2px",
                      background: "var(--bg)",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                    </svg>
                    Text Instead
                  </a>
                </div>
              </div>

              {/* Right — service details */}
              <div className="flex flex-col gap-6">
                {[
                  {
                    label: "Phone / Text",
                    value: "647-461-7779",
                    href: "tel:6474617779",
                  },
                  {
                    label: "Hours",
                    value: "24/7 — call anytime for emergencies",
                    href: null,
                  },
                  {
                    label: "Service Area",
                    value: "All of Mississauga & surrounding",
                    href: null,
                  },
                  {
                    label: "Response Time",
                    value: "Same-day for most requests",
                    href: null,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="pb-5 border-b"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <p
                      className="text-xs font-body uppercase tracking-widest mb-1"
                      style={{ color: "var(--muted)" }}
                    >
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-display font-600 text-xl transition-colors duration-150"
                        style={{ color: "var(--accent)" }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p
                        className="font-body text-base"
                        style={{ color: "var(--fg)" }}
                      >
                        {item.value}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer
          className="py-8 px-6 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p
              className="font-body text-sm"
              style={{ color: "var(--muted)" }}
            >
              &copy; {new Date().getFullYear()} Handy Deen Simple Solutions · Mississauga, ON
            </p>
            <a
              href="tel:6474617779"
              className="font-body text-sm font-semibold transition-colors duration-150"
              style={{ color: "var(--accent)" }}
            >
              647-461-7779
            </a>
          </div>
        </footer>
      </main>
    </>
  );
}
