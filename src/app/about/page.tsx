// app/about/page.tsx
"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";

/**
 * UPT CAB SERVICE — About Us
 * Blue & White theme • Animated • Fully responsive • No external libs
 */
export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Reveal-on-scroll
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
  const darkBlue = "#0f5fb2";
  const ink = "#0f172a";

  // primitives
  const page: React.CSSProperties = {
    background: "#ffffff",
    color: ink,
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  };
  const shell: React.CSSProperties = { maxWidth: 1200, margin: "0 auto", padding: "28px 16px" };
  const P: React.CSSProperties = { margin: 0, color: "#475569", lineHeight: 1.8 };
  const Card: React.CSSProperties = {
    background: "#fff",
    border: "1px solid #e6eef8",
    borderRadius: 16,
    padding: 18,
    boxShadow: "0 8px 26px rgba(25,118,210,.06)",
  };

  return (
    <main ref={rootRef} style={page}>
      {/* ======================= HERO ======================= */}
      <header
        style={{
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(1200px 420px at 70% -80px, rgba(25,118,210,.16) 0%, rgba(25,118,210,0) 70%)",
        }}
      >
        <div style={{ ...shell, paddingTop: 56, paddingBottom: 40 }}>
          <span
            data-reveal
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              borderRadius: 999,
              background: "rgba(25,118,210,.08)",
              color: blue,
              fontWeight: 900,
              border: "1px solid #d3e6ff",
              fontSize: 13,
            }}
          >
            UPT CAB SERVICE
          </span>

          <h1
            data-reveal
            style={{
              margin: "12px 0 10px",
              fontSize: "clamp(32px, 5vw, 48px)",
              lineHeight: 1.08,
              fontWeight: 900,
              letterSpacing: 0.2,
            }}
          >
            About <span style={{ color: blue }}>UPT CAB SERVICE</span>
          </h1>

          <p data-reveal style={{ ...P, maxWidth: 860 }}>
            We&apos;re India&apos;s trusted one-way cab service provider, connecting you to your destination with comfort
            and reliability. With a fleet of modern vehicles and experienced drivers, we ensure a seamless travel
            experience.
          </p>

          {/* quick highlights */}
          <div data-reveal style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
            {["Affordable", "24/7 Support", "Verified Drivers", "Clean Vehicles"].map((t) => (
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

        {/* decorative wave */}
        <svg aria-hidden width="100%" height="80" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ display: "block" }}>
          <defs>
            <linearGradient id="wave" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#e8f2ff" />
              <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          <path d="M0,80 C250,20 400,140 650,70 C900,0 1050,140 1200,60 L1200,120 L0,120 Z" fill="url(#wave)" />
        </svg>
      </header>

      {/* ======================= MISSION ======================= */}
      <section style={shell}>
        <div data-reveal style={{ ...Card }}>
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div style={iconWrap}>
              <TargetIcon color={blue} />
            </div>
            <div>
              <h2 style={{ margin: "2px 0 6px", fontSize: 26, fontWeight: 900 }}>Our Mission</h2>
              <p style={P}>
                To provide exceptional cab services, exceeding customer expectations with quality, safety, and
                affordability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= VALUES ======================= */}
      <section style={{ ...shell, paddingTop: 8 }}>
        <h2 data-reveal style={{ margin: "0 0 10px", fontSize: 26, fontWeight: 900 }}>Our Values</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0,1fr))",
            gap: 16,
            marginTop: 6,
          }}
        >
          {[
            {
              title: "Customer Satisfaction",
              desc: "Prioritizing your needs and comfort.",
              icon: SmileIcon,
            },
            {
              title: "Reliability",
              desc: "Ensuring timely and efficient services.",
              icon: ClockIcon,
            },
            {
              title: "Safety",
              desc: "Guaranteeing a secure travel experience.",
              icon: ShieldIcon,
            },
          ].map((v) => (
            <article key={v.title} data-reveal style={{ ...Card }} className="cardHover">
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={iconWrap}>
                  <v.icon color={blue} />
                </div>
                <div>
                  <h3 style={{ margin: "2px 0 6px", fontSize: 18, fontWeight: 900 }}>{v.title}</h3>
                  <p style={{ ...P, fontSize: 14 }}>{v.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ======================= WHY CHOOSE US ======================= */}
      <section style={{ ...shell, paddingTop: 8 }}>
        <h2 data-reveal style={{ margin: "0 0 10px", fontSize: 26, fontWeight: 900 }}>Why Choose Us?</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0,1fr))",
            gap: 16,
          }}
        >
          {[
            { title: "Affordable Rates", icon: RupeeIcon },
            { title: "24/7 Support", icon: HeadsetIcon },
            { title: "Verified Drivers", icon: BadgeIcon },
            { title: "Clean Vehicles", icon: SparkleIcon },
          ].map((f) => (
            <div key={f.title} data-reveal style={{ ...Card, textAlign: "center", padding: 20 }} className="cardHover">
              <div style={{ ...iconWrap, margin: "0 auto 10px" }}>
                <f.icon color={blue} />
              </div>
              <div style={{ fontWeight: 900 }}>{f.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================= CONTACT / CTA ======================= */}
      <section style={{ ...shell, paddingTop: 8, paddingBottom: 56 }}>
        <div
          data-reveal
          style={{
            borderRadius: 18,
            background: `linear-gradient(135deg, ${blue} 0%, ${darkBlue} 100%)`,
            color: "#fff",
            padding: "22px 20px",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "center",
            gap: 12,
            boxShadow: "0 18px 44px rgba(25,118,210,.35)",
          }}
        >
          <div>
            <div style={{ fontWeight: 900, fontSize: 22, lineHeight: 1.25 }}>Get in touch</div>
            <p style={{ margin: "6px 0 0", opacity: 0.95 }}>
              Mo: <a href="tel:+918826210070" style={{ color: "#fff", fontWeight: 800 }}>8826210070</a> &nbsp;•&nbsp; Web:{" "}
              <a href="https://uptcab.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontWeight: 800 }}>
                uptcab.com
              </a>
            </p>
          </div>
          <Link
            href="/contact"
            style={{
              background: "#fff",
              color: darkBlue,
              textDecoration: "none",
              fontWeight: 900,
              borderRadius: 999,
              padding: "12px 18px",
              boxShadow: "0 8px 20px rgba(0,0,0,.12)",
            }}
          >
            Book a Ride
          </Link>
        </div>
      </section>

      {/* ======================= STYLES ======================= */}
      <style>{`
        /* reveal */
        [data-reveal]{
          opacity:0;
          transform: translateY(18px);
          transition: opacity .55s cubic-bezier(.16,1,.3,1), transform .55s cubic-bezier(.16,1,.3,1);
          will-change: opacity, transform;
        }
        .visible[data-reveal]{ opacity:1; transform: translateY(0); }

        /* cards */
        .cardHover{ transition: transform .22s ease, box-shadow .22s ease; }
        .cardHover:hover{ transform: translateY(-3px); box-shadow: 0 16px 40px rgba(25,118,210,.12); }

        /* responsive grids & CTA */
        @media (max-width: 980px){
          section div[style*="grid-template-columns: repeat(4"]{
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
        @media (max-width: 680px){
          section div[style*="grid-template-columns: repeat(3"]{
            grid-template-columns: 1fr !important;
          }
          h1{ font-size: 32px !important; }
        }
      `}</style>
    </main>
  );
}

/* ========== ICONS (inline SVG, lightweight) ========== */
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

function TargetIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.8" />
      <path d="M12 3v2M21 12h-2M12 21v-2M3 12h2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function SmileIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="9" cy="10" r="1" fill={color} />
      <circle cx="15" cy="10" r="1" fill={color} />
    </svg>
  );
}
function ClockIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <path d="M12 7v5l3 2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function ShieldIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l7 3v6c0 4.5-3.5 7.5-7 9-3.5-1.5-7-4.5-7-9V6l7-3z" stroke={color} strokeWidth="1.8" />
      <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function RupeeIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M6 6h11M6 10h11M10 6s0 6 6 6c-3 0-6 2-8 6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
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
function BadgeIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l3 5 6 1-4 4 .9 6-5.9-3-5.9 3 .9-6-4-4 6-1 3-5z" stroke={color} strokeWidth="1.6" />
    </svg>
  );
}
function SparkleIcon({ color = "#1976d2" }: { color?: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l2.2 4.6L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.4L12 3z" stroke={color} strokeWidth="1.6" />
      <path d="M18 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" fill={color} opacity=".3" />
    </svg>
  );
}
