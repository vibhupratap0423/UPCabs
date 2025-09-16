"use client";
import React from "react";

type TripType = "oneway" | "roundtrip";

export default function CabHero() {
  const [tripType, setTripType] = React.useState<TripType>("roundtrip");
  const [from, setFrom] = React.useState("Mumbai");
  const [to, setTo] = React.useState("Pune");
  const [stop, setStop] = React.useState("");
  const [showStop, setShowStop] = React.useState(false);
  const [depart, setDepart] = React.useState<string>(() => new Date().toISOString().slice(0, 10));
  const [ret, setRet] = React.useState<string>(() => new Date().toISOString().slice(0, 10));
  const [pickupTime, setPickupTime] = React.useState("10:00");
  const [dropTime, setDropTime] = React.useState("21:45");

  const swap = () => {
    setFrom((f) => {
      setTo(f);
      return to;
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      tripType,
      from,
      to,
      stop: showStop ? stop : undefined,
      depart,
      return: tripType === "roundtrip" ? ret : undefined,
      pickupTime,
      dropTime,
    };
    // TODO: hook up your search/navigation here
    console.log("SEARCH:", payload);
    alert("Searching cabs...\n" + JSON.stringify(payload, null, 2));
  };

  // ---------- styles (blue / white theme) ----------
  const blue = "#1f63ecff";
  const dark = "#0f172a"; // slate-900 for headings on white
  const shell: React.CSSProperties = {
    background:
      "linear-gradient(180deg, #0B55FF 0%, #1463FF 22%, #1E3A8A 100%)",
    color: "#fff",
    padding: "18px 12px 28px",
  };
  const frame: React.CSSProperties = {
    maxWidth: 1100,
    margin: "0 auto",
  };
  const card: React.CSSProperties = {
    background: "#ffffff",
    color: dark,
    borderRadius: 18,
    padding: 14,
    boxShadow: "0 18px 60px rgba(3, 8, 20, .25)",
  };
  const pillRow: React.CSSProperties = {
    display: "flex",
    gap: 14,
    alignItems: "center",
    flexWrap: "wrap",
    padding: "8px 10px 2px",
  };
  const radioWrap: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "rgba(20,99,255,.08)",
    color: blue,
    border: `1px solid rgba(20,99,255,.22)`,
    borderRadius: 999,
    padding: "8px 12px",
    fontWeight: 700,
    cursor: "pointer",
  };
  const grid: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1.2fr 1.2fr .8fr .8fr .8fr",
    gap: 12,
    alignItems: "end",
  };
  const label: React.CSSProperties = {
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: 0.6,
    color: "#334155",
    textTransform: "uppercase",
    marginBottom: 6,
  };
  const input: React.CSSProperties = {
    width: "100%",
    borderRadius: 12,
    border: "1px solid #dbe5ff",
    background: "#f8fbff",
    padding: "12px 14px",
    fontSize: 16,
    outline: "none",
    color: "#0b1324",
  };
  const swapBtn: React.CSSProperties = {
    position: "absolute",
    right: 8,
    top: 32,
    height: 36,
    width: 36,
    borderRadius: 10,
    border: "1px solid #dbe5ff",
    background: "#fff",
    color: blue,
    fontWeight: 800 as const,
    cursor: "pointer",
  };
  const search: React.CSSProperties = {
    gridColumn: "1 / -1",
    background: blue,
    border: "none",
    color: "#fff",
    fontWeight: 900,
    fontSize: 18,
    padding: "14px 18px",
    borderRadius: 14,
    cursor: "pointer",
    boxShadow: "0 14px 40px rgba(20,99,255,.35)",
  };

  return (
    <section style={shell}>
      <div style={frame}>
        {/* Header */}
        <div style={{ margin: "6px 4px 14px" }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 900, letterSpacing: 0.2 }}>
            Book Outstation & Local Cabs
          </h1>
          <p style={{ margin: "6px 0 0", opacity: 0.9 }}>
            Reliable drivers • Transparent prices • 24×7 support
          </p>
        </div>

        {/* Card */}
        <form style={card} onSubmit={onSubmit}>
          {/* Trip type */}
          <div style={pillRow}>
            <label style={radioWrap}>
              <input
                type="radio"
                name="trip"
                value="oneway"
                checked={tripType === "oneway"}
                onChange={() => setTripType("oneway")}
                style={{ accentColor: blue }}
              />
              One-Way
            </label>
            <label style={radioWrap}>
              <input
                type="radio"
                name="trip"
                value="roundtrip"
                checked={tripType === "roundtrip"}
                onChange={() => setTripType("roundtrip")}
                style={{ accentColor: blue }}
              />
              Round-Trip
            </label>

            <button
              type="button"
              onClick={() => setShowStop((s) => !s)}
              style={{
                marginLeft: "auto",
                background: "transparent",
                border: "none",
                color: blue,
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              + Add Stop
              {showStop ? " –" : ""}
            </button>
          </div>

          {/* Fields */}
          <div style={{ ...grid, marginTop: 8 }}>
            {/* From / To with swap */}
            <div style={{ position: "relative" }}>
              <div style={label}>From</div>
              <input
                required
                style={input}
                placeholder="City / Airport / Address"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                list="top-cities"
              />
              <button type="button" aria-label="Swap" title="Swap" onClick={swap} style={swapBtn}>
                ⇄
              </button>
            </div>

            <div>
              <div style={label}>To</div>
              <input
                required
                style={input}
                placeholder="City / Airport / Address"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                list="top-cities"
              />
            </div>

            {/* Dates / times */}
            <div>
              <div style={label}>Departure</div>
              <input
                type="date"
                required
                style={input}
                value={depart}
                onChange={(e) => setDepart(e.target.value)}
              />
            </div>

            <div>
              <div style={label}>Return</div>
              <input
                type="date"
                style={{ ...input, opacity: tripType === "roundtrip" ? 1 : 0.5 }}
                value={ret}
                onChange={(e) => setRet(e.target.value)}
                disabled={tripType !== "roundtrip"}
              />
            </div>

            <div>
              <div style={label}>Pickup Time</div>
              <input
                type="time"
                required
                style={input}
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
              />
            </div>

            {/* Optional Stop row (full width, appears under To) */}
            {showStop && (
              <div style={{ gridColumn: "1 / -1" }}>
                <div style={label}>Add Stop (optional)</div>
                <input
                  style={input}
                  placeholder="Add another city or address"
                  value={stop}
                  onChange={(e) => setStop(e.target.value)}
                />
              </div>
            )}

            <div>
              <div style={label}>Drop Time</div>
              <input
                type="time"
                required
                style={input}
                value={dropTime}
                onChange={(e) => setDropTime(e.target.value)}
              />
            </div>

            {/* CTA */}
            <button type="submit" style={search}>
              SEARCH CABS
            </button>
          </div>

          {/* Datalist for quick demo suggestions */}
          <datalist id="top-cities">
            <option value="Mumbai" />
            <option value="Pune" />
            <option value="Delhi" />
            <option value="Jaipur" />
            <option value="Bengaluru" />
            <option value="Chennai" />
          </datalist>
        </form>
      </div>

      {/* Responsive tweaks */}
      <style>{`
        /* Inputs focus ring */
        input:focus {
          outline: 3px solid rgba(20,99,255,.25);
          border-color: ${blue};
          box-shadow: 0 0 0 2px rgba(20,99,255,.15) inset;
        }

        /* Collapse grid on small screens */
        @media (max-width: 980px){
          form div[style*="grid-template-columns: 1.2fr 1.2fr .8fr .8fr .8fr"]{
            grid-template-columns: 1fr 1fr;
          }
          /* Make CTA span two columns on tablet */
          button[type="submit"]{
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 640px){
          form div[style*="grid-template-columns: 1.2fr 1.2fr .8fr .8fr .8fr"]{
            grid-template-columns: 1fr;
          }
          /* keep swap button positioned well on narrow screens */
          button[aria-label="Swap"]{
            top: 34px !important;
            right: 8px !important;
          }
        }
      `}</style>
    </section>
  );
}
