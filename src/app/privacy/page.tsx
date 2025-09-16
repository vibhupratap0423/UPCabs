// app/privacy/page.tsx
"use client";

import React, { useEffect, useRef } from "react";

/**
 * UPT CAB SERVICE — Privacy Policy
 * Blue & White theme • Animated • Fully responsive • No external libraries
 */
export default function PrivacyPolicyPage() {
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
  const ink = "#0f172a";

  // primitives
  const page: React.CSSProperties = {
    background: "#ffffff",
    color: ink,
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  };
  const shell: React.CSSProperties = { maxWidth: 1100, margin: "0 auto", padding: "28px 16px 64px" };
  const P: React.CSSProperties = { margin: 0, color: "#475569", lineHeight: 1.85 };
  const Card: React.CSSProperties = {
    background: "#fff",
    border: "1px solid #e6eef8",
    borderRadius: 16,
    padding: 18,
    boxShadow: "0 10px 26px rgba(25,118,210,.06)",
  };

  const Anchor: React.CSSProperties = {
    textDecoration: "none",
    color: blue,
    fontWeight: 800,
  };

  return (
    <main ref={rootRef} style={page}>
      {/* ======================= HERO ======================= */}
      <header
        style={{
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(180deg, #f2f7ff 0%, #ffffff 100%)",
          borderBottom: "1px solid #e8f1fd",
        }}
      >
        <div style={{ ...shell, paddingTop: 48, paddingBottom: 32 }}>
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
              margin: "12px 0 8px",
              fontSize: "clamp(32px, 5vw, 46px)",
              lineHeight: 1.08,
              fontWeight: 900,
              letterSpacing: 0.2,
            }}
          >
            Privacy <span style={{ color: blue }}>Policy</span>
          </h1>

          <p data-reveal style={{ ...P, maxWidth: 820 }}>
            UPT CAB SERVICE values your privacy. This policy outlines how we collect, use, and protect your personal
            information.
          </p>

          <div
            data-reveal
            style={{
              marginTop: 14,
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              color: "#64748b",
              fontSize: 14,
            }}
          >
            <span style={{ fontWeight: 800 }}>Effective:</span> <time>2025-01-01</time>
            <span style={{ opacity: 0.35 }}>|</span>
            <span style={{ fontWeight: 800 }}>Jurisdiction:</span> India
          </div>
        </div>
      </header>

      {/* ======================= QUICK NAV ======================= */}
      <nav style={shell} aria-label="On-page Navigation">
        <div data-reveal style={{ ...Card }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8, color: blue, fontWeight: 900 }}>
            <Dot /> Quick links
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {[
              ["#introduction", "Introduction"],
              ["#collection", "Information Collection"],
              ["#use", "Use of Information"],
              ["#protection", "Data Protection"],
              ["#rights", "Your Rights"],
              ["#contact", "Contact Us"],
            ].map(([href, label]) => (
              <a key={href} href={href} style={{ ...Anchor, background: "#eef5ff", padding: "8px 12px", borderRadius: 999, border: "1px solid #d7e6ff" }}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ======================= BODY ======================= */}
      <section style={{ ...shell, paddingTop: 8, display: "grid", gap: 16 }}>
        {/* Introduction */}
        <article id="introduction" data-reveal style={{ ...Card, scrollMarginTop: 90 }}>
          <SectionTitle title="Introduction" />
          <p style={{ ...P, marginTop: 6 }}>
            UPT CAB SERVICE values your privacy. This policy outlines how we collect, use, and protect your personal information.
          </p>
        </article>

        {/* Information Collection */}
        <article id="collection" data-reveal style={{ ...Card, scrollMarginTop: 90 }}>
          <SectionTitle title="Information Collection" />
          <ul style={ul}>
            <li><strong>Personal Details:</strong> Name, contact number, email, and address.</li>
            <li><strong>Payment Information:</strong> Card details, billing address.</li>
            <li><strong>Travel Details:</strong> Pickup, drop, and route information.</li>
          </ul>

          {/* Optional: collapsible notes */}
          <details style={details}>
            <summary>How we collect information</summary>
            <p style={P}>
              We collect data when you book a ride, create an account, contact support, or interact with our website/app.
              Some data may be collected automatically via cookies/analytics for security and performance.
            </p>
          </details>
        </article>

        {/* Use of Information */}
        <article id="use" data-reveal style={{ ...Card, scrollMarginTop: 90 }}>
          <SectionTitle title="Use of Information" />
          <ul style={ul}>
            <li><strong>Provide Services:</strong> Book cabs, process payments.</li>
            <li><strong>Improve Services:</strong> Analyze travel patterns, enhance customer experience.</li>
            <li><strong>Communication:</strong> Send booking confirmations, service updates, and promotional offers.</li>
          </ul>
          <p style={{ ...P, marginTop: 8 }}>
            You can opt out of marketing communications anytime using the unsubscribe link or by contacting us.
          </p>
        </article>

        {/* Data Protection */}
        <article id="protection" data-reveal style={{ ...Card, scrollMarginTop: 90 }}>
          <SectionTitle title="Data Protection" />
          <ul style={ul}>
            <li><strong>Secure Storage:</strong> We protect your data with appropriate technical and organizational measures.</li>
            <li><strong>Confidentiality:</strong> Access is restricted to authorized personnel on a need-to-know basis.</li>
            <li><strong>No Sharing Without Consent:</strong> We do not share your data with third parties without your consent, unless required by law.</li>
          </ul>
          <details style={details}>
            <summary>Data retention</summary>
            <p style={P}>
              We retain personal data only as long as necessary for the purposes described or as required by applicable laws
              (e.g., taxation, accounting, and compliance).
            </p>
          </details>
        </article>

        {/* Your Rights */}
        <article id="rights" data-reveal style={{ ...Card, scrollMarginTop: 90 }}>
          <SectionTitle title="Your Rights" />
          <ul style={ul}>
            <li><strong>Access:</strong> Request a copy of your personal data we hold.</li>
            <li><strong>Update:</strong> Correct or update your information.</li>
            <li><strong>Opt-out:</strong> Withdraw consent for data collection or marketing communications.</li>
          </ul>
          <p style={{ ...P, marginTop: 6 }}>
            To exercise these rights, please refer to the contact details below. We may require verification to process your request.
          </p>
        </article>

        {/* Contact */}
        <article id="contact" data-reveal style={{ ...Card, scrollMarginTop: 90 }}>
          <SectionTitle title="Contact Us" />
          <p style={{ ...P, marginTop: 6 }}>
            For privacy concerns or questions, contact:
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <a href="tel:+918826210070" style={chip(blue)}>📞 8826210070</a>
            <a href="https://uptcab.com" target="_blank" rel="noopener noreferrer" style={chip("#0ea5e9")}>🌐 uptcab.com</a>
            <a href="#introduction" style={chip("#475569")}>↑ Back to top</a>
          </div>
        </article>

        {/* Footer note */}
        <p style={{ ...P, fontSize: 13, color: "#64748b", textAlign: "center", marginTop: 10 }}>
          This Privacy Policy may be updated from time to time to reflect changes in legal, technical, or business developments.
        </p>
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

        /* details */
        details[style]{ border-radius:12px; background:#f7fbff; border:1px solid #e1efff; padding:10px 12px; }
        details[open] summary{ color:#0f172a; }
        summary{ cursor:pointer; font-weight:900; color:#1976d2; outline:none; }

        /* responsive */
        @media (max-width: 720px){
          nav div[style*="display: flex"][style*="flex-wrap: wrap"] a{
            font-size: 13px !important;
          }
          h1{ font-size: 32px !important; }
          section { padding-bottom: 52px !important; }
        }
      `}</style>
    </main>
  );
}

/* ---------- Small building blocks ---------- */
function SectionTitle({ title }: { title: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: 3,
          background: "#1976d2",
          boxShadow: "0 0 0 5px rgba(25,118,210,.12)",
          flexShrink: 0,
        }}
      />
      <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>{title}</h2>
    </div>
  );
}

function Dot() {
  return (
    <span
      aria-hidden
      style={{
        width: 8,
        height: 8,
        borderRadius: 999,
        background: "#1976d2",
        display: "inline-block",
      }}
    />
  );
}

const ul: React.CSSProperties = {
  margin: "8px 0 0",
  paddingLeft: 18,
  lineHeight: 1.9,
  color: "#475569",
};

const details: React.CSSProperties = { marginTop: 12 };

/* chip factory for contact links */
const chip =
  (bg: string) =>
  ({
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 12px",
    borderRadius: 999,
    textDecoration: "none",
    background: bg,
    color: "#fff",
    fontWeight: 900,
    boxShadow: "0 8px 20px rgba(0,0,0,.12)",
  } as React.CSSProperties);
