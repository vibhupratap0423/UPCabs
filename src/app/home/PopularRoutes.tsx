// components/PopularRoutes.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";

type RouteItem = {
  city: string;          // e.g., "Delhi"
  icon: string;          // replace with your own image path
  destinations: string[]; // e.g., ["Agra", "Jaipur", ...]
};

const ROUTES: RouteItem[] = [
  {
    city: "Delhi",
    icon: "/icons/1.png",
    destinations: ["Agra", "Jaipur", "Dehradun", "Haridwar", "Chandigarh"],
  },
  {
    city: "Agra",
    icon: "/icons/2.png",
    destinations: ["New Delhi", "Gurgaon", "Noida", "Faridabad", "Ghaziabad"],
  },
  {
    city: "Jaipur",
    icon: "/icons/3.png",
    destinations: ["New Delhi", "Gurgaon", "Noida", "Faridabad", "Ghaziabad"],
  },
  {
    city: "Pune",
    icon: "/icons/4.png",
    destinations: ["Mumbai", "Shirdi", "Mahabaleshwar", "Nasik", "Aurangabad"],
  },
  {
    city: "Mumbai",
    icon: "/icons/5.png",
    destinations: ["Pune", "Nasik", "Shirdi", "Lonavala", "Mahabaleshwar"],
  },
  {
    city: "Chandigarh",
    icon: "/icons/6.png",
    destinations: ["New Delhi", "Shimla", "Manali", "Gurgaon", "Noida"],
  },
  {
    city: "Bangalore",
    icon: "/icons/7.png",
    destinations: ["Ooty", "Madikeri", "Coorg", "Vellore"],
  },
  {
    city: "Chennai",
    icon: "/icons/4.png",
    destinations: ["Vellore", "Pondicherry", "Bangalore", "Tirupati"],
  },
  {
    city: "Dehradun",
    icon: "/icons/8.png",
    destinations: ["Mussoorie", "New Delhi", "Gurgaon", "Noida", "Faridabad"],
  },
];

export default function PopularRoutes() {
  return (
    <section
      style={{
        maxWidth: 1160,
        margin: "0 auto",
        padding: "18px 16px 32px",
        fontFamily: "Inter, system-ui, Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "#f7fafc",
          border: "1px solid #e6eef8",
          borderRadius: 14,
          padding: "16px 16px 8px",
          boxShadow: "0 8px 24px rgba(25,118,210,.06)",
        }}
      >
        {/* grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0,1fr))",
            gap: 22,
          }}
        >
          {ROUTES.map((r) => (
            <div key={r.city} style={{ display: "flex", gap: 14 }}>
              {/* icon */}
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  overflow: "hidden",
                  flexShrink: 0,
                  boxShadow: "0 2px 10px rgba(0,0,0,.08)",
                }}
                aria-hidden
              >
                {/* Replace icon paths above with yours */}
                <Image
                  src={r.icon}
                  alt={`${r.city} icon`}
                  width={64}
                  height={64}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              {/* copy */}
              <div style={{ minWidth: 0 }}>
                <h4
                  style={{
                    margin: 0,
                    fontSize: 20,
                    fontWeight: 900,
                    color: "#111827",
                  }}
                >
                  Cabs From {r.city} To
                </h4>
                <p
                  style={{
                    margin: "6px 0 0",
                    color: "#374151",
                    lineHeight: 1.6,
                    fontWeight: 600,
                  }}
                >
                  {r.destinations.join(", ")}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: 18 }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "12px 20px",
              borderRadius: 999,
              background: "#1976d2",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 900,
              boxShadow: "0 10px 22px rgba(25,118,210,.25)",
            }}
          >
            Book Your Cab
          </Link>
        </div>
      </div>

      {/* responsive tweaks */}
      <style>{`
        @media (max-width: 1024px){
          section div[style*="grid-template-columns: repeat(3"]{
            grid-template-columns: repeat(2, minmax(0,1fr)) !important;
          }
        }
        @media (max-width: 640px){
          section div[style*="grid-template-columns: repeat("]{
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
