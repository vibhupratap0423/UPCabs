// app/services/page.tsx
"use client";

import React, { useEffect, useRef } from "react";

/**
 * UPT CAB SERVICE — Services page
 * Blue & white theme • Animated • Mobile friendly • No external libs
 * Title accent changed from blue to red
 */
export default function ServicesPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  // simple reveal-on-scroll
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // palette
  const blue = "#1976d2";
  const blueDark = "#0f5fb2";
  const ink = "#0f172a";
  const redAccent = "#d32f2f"; // <- title accent (changed to red)

  const page: React.CSSProperties = {
    background: "#ffffff",
    color: ink,
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  };
  const shell: React.CSSProperties = { maxWidth: 1200, margin: "0 auto", padding: "28px 16px" };

  const card: React.CSSProperties = {
    background: "#fff",
    border: "1px solid #e6eef8",
    borderRadius: 16,
    padding: 18,
    boxShadow: "0 6px 24px rgba(25, 118, 210, 0.06)",
  };

  const badge: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "8px 12px",
    borderRadius: 999,
    background: "rgba(25,118,210,.08)",
    color: blue,
    fontWeight: 800,
    fontSize: 13,
  };

  const iconWrap: React.CSSProperties = {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: "linear-gradient(180deg, #e8f2ff 0%, #f4f8ff 100%)",
    display: "grid",
    placeItems: "center",
    boxShadow: "inset 0 0 0 1px #d6e7ff",
    flexShrink: 0,
  };

  const H2: React.CSSProperties = { margin: "0 0 8px", fontSize: 30, fontWeight: 900, letterSpacing: 0.2 };
  const P: React.CSSProperties = { margin: 0, color: "#49566a", lineHeight: 1.75 };

  return (
    <main ref={rootRef} style={page}>
      {/* =============================== HERO =============================== */}
      <header
        style={{
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(1200px 420px at 70% -80px, rgba(25,118,210,.16) 0%, rgba(25,118,210,0) 70%)",
        }}
      >
        <div style={{ ...shell, paddingTop: 52, paddingBottom: 36 }}>
          <span style={badge}>UPT CAB SERVICE</span>
          <h1
            data-reveal
            style={{
              margin: "12px 0 8px",
              fontSize: "clamp(30px, 5vw, 48px)",
              fontWeight: 900,
              lineHeight: 1.08,
              color: ink,
            }}
          >
            Reliable Cab Services, <span style={{ color: blue }}>Anywhere in India</span>
          </h1>
          <p data-reveal style={{ ...P, maxWidth: 820 }}>
            From one-way rides to multi-city trips, our blue-chip fleet and 24×7 support keep you moving—safely,
            comfortably, and on time.
          </p>

          {/* quick chips */}
          <div data-reveal style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            {["One-Way", "Outstation", "Local", "Airport", "Tours", "24×7 Support"].map((t) => (
              <span
                key={t}
                style={{
                  padding: "10px 14px",
                  borderRadius: 999,
                  background: "#f1f6ff",
                  color: blue,
                  fontWeight: 800,
                  fontSize: 13,
                  border: "1px solid #dbe9ff",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* floating decorative taxis */}
        <svg
          aria-hidden
          width="100%"
          height="120"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{ display: "block", opacity: 0.6 }}
        >
          <defs>
            <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#e8f2ff" />
              <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          <path d="M0,80 C250,20 400,140 650,70 C900,0 1050,140 1200,60 L1200,120 L0,120 Z" fill="url(#g)"></path>
        </svg>
      </header>

      {/* =============================== CORE SERVICES =============================== */}
      <section style={shell}>
        <h2 data-reveal style={H2}>
          Our Services
        </h2>
        <p data-reveal style={{ ...P, marginBottom: 18, maxWidth: 760 }}>
          Book in a tap and enjoy transparent pricing, professional drivers, and live trip tracking.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0,1fr))",
            gap: 16,
            marginTop: 12,
          }}
        >
          {[
            {
              title: "One-way Cab Service",
              desc: "Point-to-point rides between Indian cities—pay only for one direction.",
              icon: CarIcon,
            },
            {
              title: "Outstation Cabs",
              desc: "Comfortable long-distance rides with courteous, verified chauffeurs.",
              icon: RouteIcon,
            },
            {
              title: "Local Cabs",
              desc: "Flexible hourly packages for errands, meetings and city sightseeing.",
              icon: CityIcon,
            },
            {
              title: "Airport Transfers",
              desc: "On-time pickup & drop with flight tracking and grace wait time.",
              icon: PlaneIcon,
            },
            {
              title: "Tour Packages",
              desc: "Curated multi-day itineraries with reliable drivers and clean cabs.",
              icon: MapIcon,
            },
            {
              title: "24×7 Support",
              desc: "Human support round-the-clock by phone & chat for total peace of mind.",
              icon: HeadsetIcon,
            },
          ].map((s) => (
            <article
              data-reveal
              key={s.title}
              style={{
                ...card,
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
              }}
              className="cardHover"
            >
              <div style={iconWrap}>
                <s.icon color={blue} />
              </div>
              <div style={{ minWidth: 0 }}>
                <h3 style={{ margin: "2px 0 6px", fontSize: 18, fontWeight: 900 }}>{s.title}</h3>
                <p style={{ ...P, fontSize: 14 }}>{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =============================== ADDITIONAL SERVICES =============================== */}
      <section style={{ ...shell, paddingTop: 8 }}>
        <h2 data-reveal style={H2}>
          Additional Services
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0,1fr))",
            gap: 14,
            marginTop: 10,
          }}
        >
          {[
            { title: "Multi-city Trips", icon: CompassIcon },
            { title: "Wedding Cab Services", icon: HeartIcon },
            { title: "Corporate Travel", icon: BriefcaseIcon },
            { title: "Tourist Cabs", icon: CameraIcon },
          ].map((s) => (
            <div key={s.title} data-reveal style={{ ...card, textAlign: "center", padding: 20 }} className="cardHover">
              <div style={{ ...iconWrap, margin: "0 auto 10px" }}>
                <s.icon color={blue} />
              </div>
              <div style={{ fontWeight: 900 }}>{s.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* =============================== CTA STRIP =============================== */}
      <section style={{ ...shell, paddingTop: 4, paddingBottom: 56 }}>
        <div
          data-reveal
          style={{
            borderRadius: 18,
            background: `linear-gradient(135deg, ${blue} 0%, ${blueDark} 100%)`,
            color: "#fff",
            padding: "22px 20px",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "center",
            gap: 12,
            boxShadow: "0 14px 36px rgba(25,118,210,.35)",
          }}
        >
          <div>
            <div style={{ fontWeight: 900, fontSize: 22, lineHeight: 1.25 }}>Ready to book your ride?</div>
            <div style={{ opacity: 0.9, marginTop: 6 }}>
              24/7 assistance • Transparent pricing • Professional drivers
            </div>
          </div>
          <a
            href="/contact"
            style={{
              background: "#fff",
              color: blueDark,
              textDecoration: "none",
              fontWeight: 900,
              borderRadius: 999,
              padding: "12px 18px",
              boxShadow: "0 8px 20px rgba(0,0,0,.12)",
            }}
          >
            Get a Quote
          </a>
        </div>
      </section>

      {/* =============================== STYLES =============================== */}
      <style>{`
        /* reveal */
        [data-reveal]{
          opacity:0;
          transform: translateY(18px);
          transition: opacity .55s cubic-bezier(.16,1,.3,1), transform .55s cubic-bezier(.16,1,.3,1);
          will-change: opacity, transform;
        }
        .visible[data-reveal]{ opacity:1; transform: translateY(0); }

        /* interactive cards */
        .cardHover{ transition: transform .22s ease, box-shadow .22s ease; }
        .cardHover:hover{ transform: translateY(-3px); box-shadow: 0 14px 36px rgba(25,118,210,.12); }

        /* responsive grids */
        @media (max-width: 980px){
          section div[style*="grid-template-columns: repeat(3"]{
            grid-template-columns: repeat(2, minmax(0,1fr)) !important;
          }
          section div[style*="grid-template-columns: 1fr auto"]{
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          section div[style*="grid-template-columns: 1fr auto"] a{
            justify-self: center;
          }
        }
        @media (max-width: 640px){
          section div[style*="grid-template-columns: repeat(2"]{
            grid-template-columns: 1fr !important;
          }
          h1{ font-size: 30px !important; }
        }
      `}</style>
    </main>
  );
}

/* =============================== ICONS (inline SVG) =============================== */
function CarIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 13h18l-1.8-5.4A2 2 0 0 0 17.3 6H6.7a2 2 0 0 0-1.9 1.6L3 13Z" stroke={color} strokeWidth="1.8" />
      <circle cx="7" cy="16.5" r="1.8" fill={color} />
      <circle cx="17" cy="16.5" r="1.8" fill={color} />
      <path d="M4 13v4m16-4v4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function RouteIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M6 19c0-3 2-5 6-5s6-2 6-5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="18" cy="6" r="2" stroke={color} strokeWidth="1.8" />
      <circle cx="6" cy="19" r="2" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}
function CityIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 20h18M6 20V8h5v12M13 20v-9h5v9" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8.5 10.5h1M8.5 13h1M8.5 15.5h1M16 12h1M16 14.5h1M16 17h1" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function PlaneIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M2 12h9l9-6-2 6 2 6-9-6H2z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
function MapIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M9 4l-5 2v14l5-2 6 2 5-2V4l-5 2-6-2z" stroke={color} strokeWidth="1.8" />
      <path d="M9 6v12M15 8v12" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}
function HeadsetIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M4 13a8 8 0 1 1 16 0v5a2 2 0 0 1-2 2h-3" stroke={color} strokeWidth="1.8" />
      <rect x="2.8" y="11.5" width="3.8" height="6" rx="1.6" stroke={color} strokeWidth="1.6" />
      <rect x="17.4" y="11.5" width="3.8" height="6" rx="1.6" stroke={color} strokeWidth="1.6" />
    </svg>
  );
}
function CompassIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <path d="M15.5 8.5L13 13l-4.5 2.5L11 11l4.5-2.5z" fill={color} />
    </svg>
  );
}
function HeartIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 20s-7-4.5-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.5-7 9-7 9z"
        stroke={color}
        strokeWidth="1.8"
        fill="none"
      />
    </svg>
  );
}
function BriefcaseIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="7" width="18" height="12" rx="2" stroke={color} strokeWidth="1.8" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" stroke={color} strokeWidth="1.8" />
      <path d="M3 12h18" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}
function CameraIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 9a2 2 0 0 1 2-2h3l2-2h4l2 2h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" stroke={color} strokeWidth="1.8" />
      <circle cx="12" cy="13" r="3.2" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}
