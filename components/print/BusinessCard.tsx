"use client";

// Standard business card: 3.5" × 2" = 336px × 192px at 96dpi
// At print: 1in = 96px screen / 25.4mm

const CARD_W = "3.5in";
const CARD_H = "2in";

function CardFront() {
  return (
    <div
      style={{
        width: CARD_W,
        height: CARD_H,
        background: "linear-gradient(135deg, #3730a3 0%, #1d4ed8 50%, #0284c7 100%)",
        borderRadius: "8px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "Inter, Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "18px 20px 14px",
        boxSizing: "border-box",
        boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact",
      }}
    >
      {/* Background circuit pattern */}
      <svg
        style={{ position: "absolute", top: 0, right: 0, opacity: 0.07, width: "160px" }}
        viewBox="0 0 160 120"
        fill="none"
      >
        <line x1="20" y1="20" x2="140" y2="20" stroke="white" strokeWidth="1.5"/>
        <line x1="140" y1="20" x2="140" y2="80" stroke="white" strokeWidth="1.5"/>
        <line x1="140" y1="80" x2="80" y2="80" stroke="white" strokeWidth="1.5"/>
        <line x1="80" y1="80" x2="80" y2="110" stroke="white" strokeWidth="1.5"/>
        <circle cx="20" cy="20" r="3" fill="white"/>
        <circle cx="140" cy="20" r="3" fill="white"/>
        <circle cx="140" cy="80" r="3" fill="white"/>
        <circle cx="80" cy="80" r="3" fill="white"/>
        <circle cx="80" cy="110" r="3" fill="white"/>
        <line x1="40" y1="50" x2="100" y2="50" stroke="white" strokeWidth="1"/>
        <line x1="40" y1="50" x2="40" y2="90" stroke="white" strokeWidth="1"/>
        <circle cx="40" cy="50" r="2" fill="white"/>
        <circle cx="100" cy="50" r="2" fill="white"/>
        <circle cx="40" cy="90" r="2" fill="white"/>
      </svg>

      {/* Logo top-left */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {/* Hexagon logo */}
        <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
          <polygon points="24,2 44,13 44,35 24,46 4,35 4,13" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
          <path d="M18.5 19.5 C18.5 18 19.5 17 21.5 17 C23.5 17 24.5 18 24.5 19.5 C24.5 21 23 21.8 21 22.5 C19 23.2 17.5 24.2 17.5 26 C17.5 27.8 18.8 29 21 29 C23.2 29 24.5 27.8 24.5 26.2"
            stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
          <path d="M25.5 17 L29.5 27 L33.5 17"
            stroke="rgba(255,255,255,0.9)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
        <div>
          <div style={{ color: "white", fontWeight: 800, fontSize: "13px", letterSpacing: "-0.3px", lineHeight: 1 }}>
            Saivira
          </div>
          <div style={{ color: "rgba(199,210,254,0.9)", fontSize: "7px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 600, marginTop: "2px" }}>
            Technologies
          </div>
        </div>
      </div>

      {/* Name & title */}
      <div>
        <div style={{ color: "white", fontWeight: 700, fontSize: "15px", lineHeight: 1.2 }}>
          Ravi Kumar
        </div>
        <div style={{ color: "rgba(199,210,254,0.9)", fontSize: "9px", fontWeight: 500, marginTop: "3px", letterSpacing: "0.5px" }}>
          Founder &amp; Managing Director
        </div>
        <div style={{ width: "28px", height: "2px", background: "rgba(125,211,252,0.8)", borderRadius: "2px", marginTop: "7px" }} />
      </div>
    </div>
  );
}

function CardBack() {
  return (
    <div
      style={{
        width: CARD_W,
        height: CARD_H,
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "Inter, Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "18px 20px",
        boxSizing: "border-box",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
      }}
    >
      {/* Left accent bar */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: "5px",
        background: "linear-gradient(to bottom, #4338ca, #0284c7)",
      }}/>

      {/* Top right corner decoration */}
      <svg style={{ position: "absolute", top: 0, right: 0, width: "80px", opacity: 0.05 }} viewBox="0 0 80 80">
        <circle cx="80" cy="0" r="60" fill="#4338ca"/>
      </svg>

      <div style={{ paddingLeft: "10px" }}>
        {/* Contact rows */}
        {[
          { emoji: "📞", text: "(616) 287-5662" },
          { emoji: "✉️", text: "info@saivira.com" },
          { emoji: "🌐", text: "www.saivira.com" },
          { emoji: "📍", text: "6140 28th St SE, STE #225\nGrand Rapids, MI 49546" },
        ].map((row) => (
          <div
            key={row.emoji}
            style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "9px" }}
          >
            <span style={{ fontSize: "10px", lineHeight: 1.5, flexShrink: 0 }}>{row.emoji}</span>
            <span style={{ fontSize: "8.5px", color: "#374151", lineHeight: 1.5, whiteSpace: "pre-line" }}>
              {row.text}
            </span>
          </div>
        ))}

        {/* Tagline */}
        <div style={{
          marginTop: "8px",
          paddingTop: "8px",
          borderTop: "1px solid #f3f4f6",
          fontSize: "7.5px",
          color: "#6366f1",
          fontStyle: "italic",
          fontWeight: 500,
          letterSpacing: "0.3px",
        }}>
          IT Staffing · Software Development · Data Engineering
        </div>
      </div>
    </div>
  );
}

export default function BusinessCard() {
  return (
    <>
      {/* Screen preview */}
      <div className="print:hidden max-w-4xl mx-auto flex flex-wrap gap-8 justify-center mb-6">
        <div>
          <p className="text-xs text-gray-400 text-center mb-2 font-medium">FRONT</p>
          <CardFront />
        </div>
        <div>
          <p className="text-xs text-gray-400 text-center mb-2 font-medium">BACK</p>
          <CardBack />
        </div>
      </div>

      {/* Print layout */}
      <style>{`
        @media print {
          @page { size: 8.5in 11in; margin: 0.5in; }
          body { background: white !important; }
        }
      `}</style>
      <div className="hidden print:flex gap-8 flex-wrap mb-12">
        <CardFront />
        <CardBack />
      </div>
    </>
  );
}
