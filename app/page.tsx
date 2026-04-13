import Image from "next/image";
import ServiceCard from "@/components/ServiceCard";

const PHOTOS = [
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEd665MkMxwE7igGqMqqWeWFUcyuyx677QnfDZEjIcyeInDPzFqAtkkCBu-26d5blAeLjmdhOm-5vGtWAjRqTkZQudFtU6PtreY1C3vMPCmaCD8svM0HvCLJ2-D77nQTOziMyBWig=w800-h600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFJbzsipghgFxe2NYBl6ZFUG_DdHLoM7xduqpLwr9b1aObagCY7aGXRq3JBkfvLpPVhPbHEFXq6gQu82o6cAQgjSHgCvZoiVYjEGqqYRKZ7xzkwjllC_4MCT6XfUDM1NaONMeZl=w800-h600",
  "https://lh3.googleusercontent.com/gps-cs-s/AHVAwequAd8rszEt62mWsMgz5NLNU9I4_gTdJKrNnZ40DZHLA2a5nEB_eS-pF6dlvi8p6tA-RcboET_cYs1mXXQMa3E7q95BGprnbrUbe165E2qZHa0vAY37rVD1gh-wg47D5Wz_bR-YrA=w800-h600",
];

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function AcIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function HeatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 12c-2-2.5-2-5 0-7s2-4.5 0-7" />
      <path d="M6 12c-2-2.5-2-5 0-7s2-4.5 0-7" />
      <path d="M18 12c-2-2.5-2-5 0-7s2-4.5 0-7" />
      <path d="M3 20h18" />
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function PatioIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 3h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 17v-.08z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function Home() {
  return (
    <div style={{ backgroundColor: "oklch(0.12 0.02 240)", color: "oklch(0.95 0.005 240)", fontFamily: "var(--font-body, Heebo, sans-serif)" }}>

      {/* NAV */}
      <nav
        style={{ borderBottom: "1px solid oklch(0.22 0.02 240)" }}
        className="sticky top-0 z-50 backdrop-blur-sm"
      >
        <div
          style={{ backgroundColor: "oklch(0.12 0.02 240 / 0.92)" }}
          className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between"
        >
          <span
            style={{
              fontFamily: "var(--font-display, Antonio, sans-serif)",
              color: "oklch(0.95 0.005 240)",
              letterSpacing: "0.05em",
              fontSize: "1.15rem",
              fontWeight: 700,
            }}
          >
            BAKERSFIELD HVAC EXPERTS
          </span>
          <a
            href="tel:+16612496033"
            style={{
              backgroundColor: "oklch(0.72 0.16 78)",
              color: "oklch(0.12 0.02 240)",
              fontWeight: 700,
              fontSize: "0.875rem",
              letterSpacing: "0.04em",
            }}
            className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-lg transition-opacity hover:opacity-90 active:scale-[0.97]"
            aria-label="Call Bakersfield HVAC Experts"
          >
            <PhoneIcon />
            (661) 249-6033
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-5 pt-16 pb-12 lg:pt-24 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: copy */}
          <div>
            {/* Rating badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 animate-fade-up"
              style={{
                backgroundColor: "oklch(0.72 0.16 78 / 0.12)",
                border: "1px solid oklch(0.72 0.16 78 / 0.25)",
              }}
            >
              <div className="flex gap-0.5" style={{ color: "oklch(0.72 0.16 78)" }}>
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              </div>
              <span
                className="text-sm font-semibold"
                style={{ color: "oklch(0.72 0.16 78)" }}
              >
                4.9 — 16 Google Reviews
              </span>
            </div>

            <h1
              className="animate-fade-up-delay-1"
              style={{
                fontFamily: "var(--font-display, Antonio, sans-serif)",
                fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
                fontWeight: 700,
                lineHeight: 1.0,
                letterSpacing: "0.01em",
                color: "oklch(0.95 0.005 240)",
              }}
            >
              BAKERSFIELD&apos;S{" "}
              <span style={{ color: "oklch(0.72 0.16 78)" }}>
                HIGHEST-RATED
              </span>{" "}
              HVAC TEAM
            </h1>

            <p
              className="mt-5 text-lg leading-relaxed animate-fade-up-delay-2"
              style={{ color: "oklch(0.72 0.01 240)", maxWidth: "48ch" }}
            >
              Tom personally shows up, stands behind every job, and doesn&apos;t leave until it&apos;s right. AC repair, heating, full installs — and they&apos;ll even rebuild your patio.
            </p>

            {/* Trust row */}
            <div className="mt-6 flex flex-wrap gap-4 animate-fade-up-delay-2">
              {["Open 7 Days, 7am–9pm", "Tom Shows Up Himself", "Honest Pricing"].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: "oklch(0.75 0.01 240)" }}
                >
                  <span style={{ color: "oklch(0.72 0.16 78)" }}><CheckIcon /></span>
                  {item}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 animate-fade-up-delay-3">
              <a
                href="tel:+16612496033"
                style={{
                  backgroundColor: "oklch(0.72 0.16 78)",
                  color: "oklch(0.12 0.02 240)",
                  fontWeight: 700,
                  fontSize: "1rem",
                }}
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl transition-opacity hover:opacity-90 active:scale-[0.97]"
                aria-label="Call Tom now"
              >
                <PhoneIcon />
                Call Tom Now
              </a>
              <a
                href="#services"
                style={{
                  border: "1px solid oklch(0.30 0.02 240)",
                  color: "oklch(0.80 0.005 240)",
                }}
                className="flex items-center justify-center px-7 py-3.5 rounded-xl transition-colors hover:bg-[oklch(0.18_0.02_240)] active:scale-[0.97]"
              >
                View Services
              </a>
            </div>

            {/* Hours & location strip */}
            <div
              className="mt-8 flex flex-wrap gap-5 text-sm animate-fade-up-delay-3"
              style={{ color: "oklch(0.55 0.01 240)" }}
            >
              <span className="flex items-center gap-1.5">
                <ClockIcon /> Mon–Sun 7am–9pm
              </span>
              <span className="flex items-center gap-1.5">
                <MapPinIcon /> 1919 K St, Bakersfield, CA
              </span>
            </div>
          </div>

          {/* Right: photo stack */}
          <div className="relative animate-fade-up-delay-2">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]" style={{ boxShadow: "0 32px 64px -16px oklch(0 0 0 / 0.6)" }}>
              <Image
                src={PHOTOS[0]}
                alt="Bakersfield HVAC Experts — AC installation work"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, oklch(0.10 0.02 240 / 0.5) 0%, transparent 60%)" }}
              />
            </div>
            {/* Floating review card */}
            <div
              className="absolute -bottom-5 -left-4 lg:-left-8 px-4 py-3 rounded-xl shadow-xl"
              style={{
                backgroundColor: "oklch(0.20 0.025 240)",
                border: "1px solid oklch(0.28 0.02 240)",
                maxWidth: "220px",
              }}
            >
              <div className="flex gap-0.5 mb-1" style={{ color: "oklch(0.72 0.16 78)" }}>
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "oklch(0.80 0.005 240)" }}>
                &ldquo;Would give 6 stars if I could. Tom and his crew were outstanding.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ backgroundColor: "oklch(0.16 0.02 240)", borderTop: "1px solid oklch(0.22 0.02 240)", borderBottom: "1px solid oklch(0.22 0.02 240)" }}>
        <div className="max-w-6xl mx-auto px-5 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "4.9★", label: "Google Rating" },
            { value: "16", label: "5-Star Reviews" },
            { value: "7", label: "Days a Week" },
            { value: "7am–9pm", label: "Daily Hours" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: "var(--font-display, Antonio, sans-serif)",
                  fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                  fontWeight: 700,
                  color: "oklch(0.72 0.16 78)",
                  letterSpacing: "0.02em",
                }}
              >
                {value}
              </div>
              <div className="text-sm mt-0.5" style={{ color: "oklch(0.55 0.01 240)" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-5 py-16 lg:py-24">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "oklch(0.72 0.16 78)" }}>
            What We Do
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display, Antonio, sans-serif)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: "oklch(0.95 0.005 240)",
            }}
          >
            SERVICES
          </h2>
        </div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          style={{ borderRadius: "1rem", overflow: "hidden", border: "1px solid oklch(0.22 0.02 240)" }}
        >
          {[
            {
              icon: <AcIcon />,
              title: "AC Repair",
              description: "Fast diagnosis and repair of residential AC systems. We find the real problem and fix it right the first time.",
              delay: 0,
            },
            {
              icon: <HeatIcon />,
              title: "Heating Repair",
              description: "Furnace and heating system repair for Bakersfield winters. Same professional standard, same honest pricing.",
              delay: 80,
            },
            {
              icon: <WrenchIcon />,
              title: "HVAC Installation",
              description: "Full system installation with precision setup. Tom oversees every install personally to ensure it's done right.",
              delay: 160,
            },
            {
              icon: <PatioIcon />,
              title: "Patio Construction",
              description: "Tom's crew also builds patios — punctual, clean every day, and guaranteed to deliver on what they promise.",
              delay: 240,
            },
          ].map((s) => (
            <div key={s.title} style={{ backgroundColor: "oklch(0.16 0.02 240)" }}>
              <ServiceCard
                icon={s.icon}
                title={s.title}
                description={s.description}
                delay={s.delay}
              />
            </div>
          ))}
        </div>
      </section>

      {/* PHOTOS */}
      <section style={{ backgroundColor: "oklch(0.15 0.02 240)" }} className="py-12">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-3 gap-3 rounded-2xl overflow-hidden">
            {PHOTOS.map((src, i) => (
              <div key={i} className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={src}
                  alt={`Bakersfield HVAC Experts job photo ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 33vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-5 py-16 lg:py-24">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "oklch(0.72 0.16 78)" }}>
            What Customers Say
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display, Antonio, sans-serif)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: "oklch(0.95 0.005 240)",
            }}
          >
            THE REVIEWS SPEAK
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              quote: "Tom and his crew tore down and rebuilt our patio — they were there on time every single day, cleaned up after themselves, and the finished result was even better than what we planned. Couldn&apos;t have asked for more.",
              context: "Patio rebuild project",
            },
            {
              quote: "Our family needed HVAC help and Tom showed up personally. Professional, honest, and genuinely cared about getting it right. Would give 6 stars if Google let me.",
              context: "Residential HVAC service",
            },
            {
              quote: "Quick response, fair price, and the work was done right. Tom stands behind what he does — you can feel that from start to finish.",
              context: "AC repair",
            },
            {
              quote: "No nonsense, no upselling. Tom diagnosed the issue, fixed exactly what was wrong, and was done in less time than I expected. This is how it should always be.",
              context: "Heating system repair",
            },
          ].map(({ quote, context }, i) => (
            <div
              key={i}
              className="rounded-xl p-6"
              style={{
                backgroundColor: "oklch(0.16 0.02 240)",
                border: "1px solid oklch(0.22 0.02 240)",
              }}
            >
              <div className="flex gap-0.5 mb-3" style={{ color: "oklch(0.72 0.16 78)" }}>
                {[...Array(5)].map((_, j) => <StarIcon key={j} />)}
              </div>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: "oklch(0.82 0.005 240)" }}
                dangerouslySetInnerHTML={{ __html: `&ldquo;${quote}&rdquo;` }}
              />
              <p className="text-xs" style={{ color: "oklch(0.52 0.01 240)" }}>
                — Verified customer · {context}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT TOM */}
      <section style={{ backgroundColor: "oklch(0.15 0.02 240)", borderTop: "1px solid oklch(0.20 0.02 240)" }} className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "oklch(0.72 0.16 78)" }}>
              Why We&apos;re Different
            </p>
            <h2
              className="mb-5"
              style={{
                fontFamily: "var(--font-display, Antonio, sans-serif)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "0.02em",
                color: "oklch(0.95 0.005 240)",
              }}
            >
              TOM SHOWS UP.<br />EVERY TIME.
            </h2>
            <p className="text-base leading-relaxed mb-5" style={{ color: "oklch(0.72 0.01 240)", maxWidth: "56ch" }}>
              When you call Bakersfield HVAC Experts, you&apos;re not calling a call center. Tom personally responds to every review, personally handles every job with his crew, and personally guarantees the work. That&apos;s why 16 customers have given a perfect 4.9-star rating.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "oklch(0.72 0.01 240)", maxWidth: "56ch" }}>
              Bakersfield summers are brutal. You need HVAC you can trust — not just when it&apos;s convenient, but 7 days a week, from 7am to 9pm, every month of the year.
            </p>
          </div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-5 py-16 lg:py-24">
        <div
          className="rounded-2xl p-8 lg:p-14 text-center"
          style={{
            backgroundColor: "oklch(0.72 0.16 78 / 0.08)",
            border: "1px solid oklch(0.72 0.16 78 / 0.20)",
          }}
        >
          <h2
            className="mb-4"
            style={{
              fontFamily: "var(--font-display, Antonio, sans-serif)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: "oklch(0.95 0.005 240)",
            }}
          >
            READY TO GET IT FIXED?
          </h2>
          <p className="mb-8 text-lg" style={{ color: "oklch(0.72 0.01 240)" }}>
            Call Tom directly. Open 7 days a week, 7am–9pm.
          </p>
          <a
            href="tel:+16612496033"
            style={{
              backgroundColor: "oklch(0.72 0.16 78)",
              color: "oklch(0.12 0.02 240)",
              fontWeight: 700,
              fontSize: "1.1rem",
            }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl transition-opacity hover:opacity-90 active:scale-[0.97]"
            aria-label="Call Bakersfield HVAC Experts"
          >
            <PhoneIcon />
            (661) 249-6033
          </a>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm" style={{ color: "oklch(0.55 0.01 240)" }}>
            <span className="flex items-center gap-1.5"><ClockIcon /> Mon–Sun 7am–9pm</span>
            <span className="flex items-center gap-1.5"><MapPinIcon /> 1919 K St, Bakersfield, CA 93301</span>
          </div>
          <div className="mt-4">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Bakersfield%20HVAC%20Experts&query_place_id=ChIJAQzoRkBs6oARmNAYFIMMlF4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm transition-opacity hover:opacity-80"
              style={{ color: "oklch(0.72 0.16 78)" }}
            >
              Get Directions →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{ borderTop: "1px solid oklch(0.20 0.02 240)" }}
        className="py-8"
      >
        <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm" style={{ color: "oklch(0.42 0.01 240)" }}>
          <span
            style={{
              fontFamily: "var(--font-display, Antonio, sans-serif)",
              letterSpacing: "0.05em",
              color: "oklch(0.55 0.01 240)",
            }}
          >
            BAKERSFIELD HVAC EXPERTS
          </span>
          <span>Bakersfield, CA · (661) 249-6033 · Mon–Sun 7am–9pm</span>
        </div>
      </footer>
    </div>
  );
}
