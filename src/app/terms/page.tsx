// app/terms/page.tsx
"use client";

import React, { useEffect, useRef } from "react";

/**
 * UPT CAB SERVICE — Terms & Conditions
 * Blue/White theme • Animated • Fully responsive • No external libs
 * Tip: tweak the CONSTS below to update policy text without editing copy.
 */

/* ---------- EASY-TO-EDIT CONSTANTS ---------- */
const CANCEL_WINDOW_HOURS = 24;         // hours before pickup when fee applies
const CANCELLATION_FEE_PERCENT = 25;    // % fee for late cancellation
const SERVICE_AREA = "All India";       // service coverage
const GOVERNING_LAW = "Laws of India";  // governing law
const JURISDICTION = "courts within your local jurisdiction"; // e.g., "Courts of Delhi, India"

export default function TermsPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Reveal-on-scroll
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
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
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // palette
  const blue = "#1976d2";
  const ink = "#0f172a";

  // primitives
  const page: React.CSSProperties = {
    background: "#ffffff",
    color: ink,
    fontFamily:
      "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  };
  const shell: React.CSSProperties = {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "28px 16px 72px",
  };
  const Card: React.CSSProperties = {
    background: "#fff",
    border: "1px solid #e6eef8",
    borderRadius: 16,
    padding: 18,
    boxShadow: "0 10px 28px rgba(25,118,210,.06)",
  };
  const P: React.CSSProperties = { margin: 0, color: "#475569", lineHeight: 1.85 };

  return (
    <main ref={rootRef} style={page}>
      {/* ======================= HERO ======================= */}
      <header
        style={{
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(180deg,#f2f7ff 0%, #ffffff 100%)",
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
            Terms & <span style={{ color: blue }}>Conditions</span>
          </h1>

          <p data-reveal style={{ ...P, maxWidth: 820 }}>
            Please read these Terms carefully. By booking or using our services,
            you acknowledge that you have read, understood, and agree to be
            bound by them.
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
            <span style={{ fontWeight: 800 }}>Version:</span> 1.0
            <span style={{ opacity: 0.35 }}>|</span>
            <span style={{ fontWeight: 800 }}>Effective:</span> 2025-01-01
            <span style={{ opacity: 0.35 }}>|</span>
            <span style={{ fontWeight: 800 }}>Jurisdiction:</span> India
          </div>
        </div>
      </header>

      {/* ======================= QUICK NAV ======================= */}
      <nav
        aria-label="On-page Navigation"
        style={{ ...shell, paddingTop: 18, paddingBottom: 0 }}
      >
        <div data-reveal style={{ ...Card }}>
          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              marginBottom: 10,
              color: blue,
              fontWeight: 900,
            }}
          >
            <Dot /> Quick links
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[
              ["#intro", "Introduction"],
              ["#booking", "Booking & Payment"],
              ["#cancel", "Cancellation"],
              ["#refund", "Refund"],
              ["#liability", "Liability"],
              ["#driver", "Driver Conduct"],
              ["#customer", "Customer Conduct"],
              ["#area", "Service Area"],
              ["#pricing", "Pricing"],
              ["#law", "Governing Law"],
              ["#changes", "Changes to Terms"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                style={{
                  textDecoration: "none",
                  color: blue,
                  fontWeight: 800,
                  background: "#eef5ff",
                  border: "1px solid #d7e6ff",
                  padding: "8px 12px",
                  borderRadius: 999,
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ======================= BODY SECTIONS ======================= */}
      <section
        style={{
          ...shell,
          paddingTop: 18,
          display: "grid",
          gap: 16,
        }}
      >
        <Clause id="intro" n={1} title="Introduction">
          <p style={P}>
            These terms govern your use of UPT CAB SERVICE’s services. If you do
            not agree, please refrain from using or booking our services.
          </p>
        </Clause>

        <Clause id="booking" n={2} title="Booking & Payment">
          <ul style={ul}>
            <li>
              Customers must provide <strong>accurate booking information</strong>.
            </li>
            <li>
              <strong>Payment</strong> must be made in full before or at the time
              of service, as specified during checkout/confirmation.
            </li>
          </ul>
        </Clause>

        <Clause id="cancel" n={3} title="Cancellation Policy">
          <ul style={ul}>
            <li>
              Cancellations made{" "}
              <strong>
                within {CANCEL_WINDOW_HOURS} hours before the scheduled pickup
              </strong>{" "}
              will incur a{" "}
              <strong>{CANCELLATION_FEE_PERCENT}% cancellation fee</strong>.
            </li>
            <li>
              No-show at pickup time may be treated as a cancellation and may be
              non-refundable.
            </li>
          </ul>
          <Tip>
            To avoid charges, cancel or reschedule as early as possible from your
            booking dashboard or by contacting support.
          </Tip>
        </Clause>

        <Clause id="refund" n={4} title="Refund Policy">
          <p style={P}>
            Refunds will be processed according to our refund policy. Eligible
            refunds are typically issued to the original payment method within a
            reasonable processing period.
          </p>
        </Clause>

        <Clause id="liability" n={5} title="Liability">
          <p style={P}>
            UPT CAB SERVICE is not responsible for any damage, delay, or loss
            caused by unforeseen circumstances including but not limited to
            traffic conditions, weather, strikes, public disturbances, or
            regulatory checks.
          </p>
        </Clause>

        <Clause id="driver" n={6} title="Driver Conduct">
          <p style={P}>
            Drivers represent UPT CAB SERVICE and are expected to behave
            professionally, follow road safety norms, and comply with applicable
            laws.
          </p>
        </Clause>

        <Clause id="customer" n={7} title="Customer Conduct">
          <p style={P}>
            Customers must behave respectfully towards drivers and other
            passengers, avoid prohibited items/activities, and follow reasonable
            instructions for safety.
          </p>
        </Clause>

        <Clause id="area" n={8} title="Service Area">
          <p style={P}>
            UPT CAB SERVICE operates in <strong>{SERVICE_AREA}</strong>. Specific
            route availability may vary by city or season.
          </p>
        </Clause>

        <Clause id="pricing" n={9} title="Pricing">
          <p style={P}>
            Prices are dynamic and subject to change without prior notice. Final
            fares are displayed at the time of booking and in the booking
            confirmation.
          </p>
        </Clause>

        <Clause id="law" n={10} title="Governing Law & Jurisdiction">
          <p style={P}>
            These Terms are governed by the <strong>{GOVERNING_LAW}</strong>. Any
            disputes shall be subject to the exclusive jurisdiction of the{" "}
            <strong>{JURISDICTION}</strong>.
          </p>
        </Clause>

        <Clause id="changes" n={11} title="Changes to Terms">
          <p style={P}>
            UPT CAB SERVICE reserves the right to modify these Terms at any time
            without prior notice. Changes become effective upon posting on this
            page. Your continued use constitutes acceptance of the revised Terms.
          </p>
        </Clause>

        {/* Accept / Back to top */}
        <div data-reveal style={{ ...Card, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a href="#intro" style={chip("#475569")}>↑ Back to top</a>
          <a href="/#" style={chip(blue)}>I Agree — Continue to Booking</a>
        </div>

        <p
          style={{
            ...P,
            fontSize: 13,
            color: "#64748b",
            textAlign: "center",
            marginTop: 4,
          }}
        >
          Last updated: 2025-01-01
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

        /* section hover lift */
        article.tc-card{ transition: transform .2s ease; }
        article.tc-card:hover{ transform: translateY(-2px); }

        /* responsive */
        @media (max-width: 760px){
          nav div[style*="display: flex"][style*="flex-wrap: wrap"] a{
            font-size: 13px !important;
          }
          h1{ font-size: 32px !important; }
          section { padding-bottom: 56px !important; }
        }
      `}</style>
    </main>
  );
}

/* ---------- Small building blocks ---------- */

function Clause({
  id,
  n,
  title,
  children,
}: {
  id: string;
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  const blue = "#1976d2";
  return (
    <article
      id={id}
      data-reveal
      className="tc-card"
      style={{
        background: "#fff",
        border: "1px solid #e6eef8",
        borderRadius: 16,
        padding: 18,
        boxShadow: "0 10px 26px rgba(25,118,210,.06)",
        scrollMarginTop: 90,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span
          aria-hidden
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: blue,
            color: "#fff",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 900,
            boxShadow: "0 6px 18px rgba(25,118,210,.35)",
            flexShrink: 0,
          }}
        >
          {n}
        </span>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 900 }}>{title}</h2>
      </div>
      <div style={{ marginTop: 10 }}>{children}</div>
    </article>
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

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        marginTop: 10,
        background: "#f7fbff",
        border: "1px solid #e1efff",
        borderRadius: 12,
        padding: "10px 12px",
        color: "#0f172a",
      }}
    >
      <strong style={{ color: "#1976d2" }}>Tip:</strong> {children}
    </div>
  );
}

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
