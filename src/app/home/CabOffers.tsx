"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";

type Offer = {
  img: string;
  alt: string;
  title: string;
  blurb: string;
  cta: { label: string; href: string };
};

const CAB_OFFERS: Offer[] = [
  {
    img: "/cab/1.png",
    alt: "Travel across the country on cabs",
    title: "TRAVEL ACROSS THE COUNTRY WITH:",
    blurb: "Up to 20% OFF* + Additional Savings on EMI on cabs",
    cta: { label: "VIEW DETAILS", href: "#" },
  },
  {
    img: "/cab/2.png",
    alt: "Save more, travel more on cabs",
    title: "SAVE MORE, TRAVEL MORE:",
    blurb: "Grab up to 15% OFF* on flights, hotels, buses & outstation cabs",
    cta: { label: "VIEW DETAILS", href: "/cabs/offers/savemore" },
  },
  {
    img: "/cab/3.png",
    alt: "Explore top cab routes",
    title: "Explore Top Routes for Outstation Cabs",
    blurb: "Starting @ ₹10/km* & book reliable journeys with us!",
    cta: { label: "BOOK NOW", href: "/cabs/offers/routes" },
  },
  {
    img: "/cab/4.png",
    alt: "Save big on your trips",
    title: "SAVE BIG ON YOUR TRIPS:",
    blurb: "Grab up to 15% OFF* on flights, hotels, buses & outstation cabs",
    cta: { label: "VIEW DETAILS", href: "/cabs/offers/big"},
  },
];

export default function CabOffers() {
  return (
    <section
      style={{
        maxWidth: 1160,
        margin: "0 auto",
        padding: "24px 16px 40px",
        fontFamily: "Inter, system-ui, Arial, sans-serif",
      }}
    >
      {/* Header (Cabs only) */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 16,
          marginBottom: 12,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900 }}>Offers</h2>
        <span
          style={{
            paddingBottom: 4,
            borderBottom: "3px solid #1976d2",
            color: "#1976d2",
            fontWeight: 800,
          }}
        >
          Cabs
        </span>
      </div>

      {/* Grid of offers */}
      <div style={{ display: "grid", gap: 16 }}>
        {CAB_OFFERS.map((o, i) => (
          <article
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "240px 1fr",
              gap: 16,
              background: "#fff",
              border: "1px solid #e6e8ec",
              borderRadius: 14,
              padding: 14,
              boxShadow: "0 2px 10px rgba(20,23,28,.04)",
            }}
          >
            {/* Image */}
            <figure
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "4/3",
                overflow: "hidden",
                borderRadius: 12,
                background: "#eef2f7",
                margin: 0,
              }}
            >
              <Image
                src={o.img}
                alt={o.alt}
                fill
                sizes="(max-width: 780px) 100vw, 560px"
                style={{ objectFit: "cover" }}
                priority={i === 0}
              />
            </figure>

            {/* Copy */}
            <div style={{ display: "grid", alignContent: "center" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                <h3
                  style={{
                    margin: "0 0 6px",
                    fontSize: 22,
                    fontWeight: 900,
                    lineHeight: 1.2,
                    color: "#000", // <- title color set to black
                  }}
                >
                  {o.title}
                </h3>

                <small
                  style={{
                    color: "#8a93a1",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  T&C&apos;S APPLY
                </small>
              </div>

              <p
                style={{
                  margin: "0 0 14px",
                  color: "#266fbeff",
                  lineHeight: 1.6,
                  fontSize: 15,
                }}
              >
                {o.blurb}
              </p>

              <div>
                <Link
                  href={o.cta.href}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontWeight: 800,
                    textDecoration: "none",
                    color: "#1976d2",
                    border: "2px solid #1976d2",
                    borderRadius: 999,
                    padding: "10px 14px",
                  }}
                >
                  {o.cta.label}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* mobile tweaks */}
      <style>{`
        @media (max-width: 840px){
          article[style*="grid-template-columns: 240px 1fr"]{
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
