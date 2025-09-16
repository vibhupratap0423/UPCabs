"use client";

import React from "react";
import Link from "next/link";

/* Simple inline SVG icons (no extra packages) */
const IconCab = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M3 13h18" />
    <path d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.5L19 13" />
    <path d="M7 17h0" />
    <path d="M17 17h0" />
    <rect x="3" y="13" width="18" height="6" rx="2" />
  </svg>
);

const IconInfo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

const IconShield = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M12 2l7 4v5c0 5-3.5 9-7 11-3.5-2-7-6-7-11V6l7-4z" />
  </svg>
);

const IconFile = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12V8z" />
    <path d="M14 2v6h6" />
  </svg>
);

const IconMenu = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

const IconClose = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const toggle = () => setOpen((s) => !s);
  const close = () => setOpen(false);

  const blue = "#1976d2";

  const navWrap: React.CSSProperties = {
    position: "sticky",
    top: 0,
    zIndex: 50,
    background: "#fff",
    borderBottom: "1px solid #e9eef5",
    boxShadow: "0 2px 10px rgba(0,0,0,.04)",
  };

  const container: React.CSSProperties = {
    maxWidth: 1180,
    margin: "0 auto",
    padding: "10px 16px",
    display: "flex",
    alignItems: "center",
    gap: 16,
  };

  const brand: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    color: blue,
    fontWeight: 900,
    letterSpacing: 0.5,
    textDecoration: "none",
    fontSize: 20,
  };

  const menu: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 18,
    marginLeft: "auto",
    marginRight: "auto",
  };

  const link: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    color: "#2a3441",
    textDecoration: "none",
    fontWeight: 700,
    padding: "8px 10px",
    borderRadius: 10,
  };

  const loginWrap: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginLeft: "auto",
  };

  const btn: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 38,
    padding: "0 14px",
    borderRadius: 999,
    fontWeight: 800,
    textDecoration: "none",
  };

  return (
    <header style={navWrap}>
      <div style={container}>
        {/* Left: Logo */}
        <Link href="/" style={brand} onClick={close}>
          {/* tiny taxi glyph */}
          <span
            aria-hidden
            style={{
              width: 22,
              height: 22,
              borderRadius: 6,
              background: blue,
              color: "#fff",
              display: "grid",
              placeItems: "center",
              fontSize: 14,
              fontWeight: 900,
            }}
          >
            🚕
          </span>
          CabX
        </Link>

        {/* Middle: Menu (desktop) */}
        <nav className="desktopMenu" style={menu} aria-label="Main">
          <Link href="/service" style={link}>
            <IconCab /> Cab Services
          </Link>
          <Link href="/about" style={link}>
            <IconInfo /> About
          </Link>
          <Link href="/privacy" style={link}>
            <IconShield /> Privacy Policy
          </Link>
          <Link href="/terms" style={link}>
            <IconFile /> Terms &amp; Conditions
          </Link>
        </nav>

        {/* Right: Auth buttons (desktop) */}
        <div className="desktopAuth" style={loginWrap}>
          <Link
            href="/login"
            style={{
              ...btn,
              color: blue,
              border: `2px solid ${blue}`,
              background: "transparent",
            }}
          >
            Log in
          </Link>
          <Link
            href="/signup"
            style={{
              ...btn,
              color: "#fff",
              background: blue,
              boxShadow: "0 8px 22px rgba(25,118,210,.25)",
            }}
          >
            Sign up
          </Link>
        </div>

        {/* Mobile: hamburger */}
        <button
          className="hamburger"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={toggle}
          style={{
            marginLeft: 8,
            border: "none",
            background: "transparent",
            display: "none",
            color: "#2a3441",
          }}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div
          className="mobilePanel"
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "4px 16px 14px",
          }}
        >
          <nav aria-label="Mobile">
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gap: 6,
              }}
            >
              <li>
                <Link href="/cabs" onClick={close} style={{ ...link, padding: "10px 12px" }}>
                  <IconCab /> Cab Services
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={close} style={{ ...link, padding: "10px 12px" }}>
                  <IconInfo /> About
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" onClick={close} style={{ ...link, padding: "10px 12px" }}>
                  <IconShield /> Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" onClick={close} style={{ ...link, padding: "10px 12px" }}>
                  <IconFile /> Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </nav>

          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <Link
              href="/login"
              onClick={close}
              style={{
                ...btn,
                flex: 1,
                color: blue,
                border: `2px solid ${blue}`,
                background: "transparent",
              }}
            >
              Log in
            </Link>
            <Link
              href="/signup"
              onClick={close}
              style={{
                ...btn,
                flex: 1,
                color: "#fff",
                background: blue,
                boxShadow: "0 8px 22px rgba(25,118,210,.25)",
              }}
            >
              Sign up
            </Link>
          </div>
        </div>
      )}

      {/* Responsive rules */}
      <style>{`
        @media (max-width: 960px){
          .desktopMenu, .desktopAuth { display: none !important; }
          .hamburger { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
