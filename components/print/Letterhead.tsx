"use client";

// A4: 210mm × 297mm

export default function Letterhead() {
  return (
    <>
      <style>{`
        @media print {
          @page letterhead { size: A4 portrait; margin: 0; }
          .letterhead-page { page: letterhead; }
        }
      `}</style>

      {/* Screen wrapper */}
      <div className="print:hidden flex justify-center mb-10">
        <LetterheadBody />
      </div>

      {/* Print */}
      <div className="hidden print:block letterhead-page" style={{ pageBreakBefore: "always" }}>
        <LetterheadBody />
      </div>
    </>
  );
}

function LetterheadBody() {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div
      style={{
        width: "210mm",
        minHeight: "297mm",
        background: "#ffffff",
        fontFamily: "Inter, Arial, sans-serif",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 4px 40px rgba(0,0,0,0.12)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── HEADER ─────────────────────────────────────────────── */}
      <div
        style={{
          background: "linear-gradient(135deg, #312e81 0%, #1d4ed8 60%, #0284c7 100%)",
          padding: "0",
          position: "relative",
          overflow: "hidden",
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact",
        }}
      >
        {/* Circuit background texture */}
        <svg
          style={{ position: "absolute", top: 0, right: 0, opacity: 0.07, height: "100%", width: "280px" }}
          viewBox="0 0 280 120"
          fill="none"
          preserveAspectRatio="xMaxYMid meet"
        >
          <line x1="10"  y1="20" x2="200" y2="20" stroke="white" strokeWidth="1.5"/>
          <line x1="200" y1="20" x2="200" y2="80" stroke="white" strokeWidth="1.5"/>
          <line x1="200" y1="80" x2="260" y2="80" stroke="white" strokeWidth="1.5"/>
          <line x1="80"  y1="20" x2="80"  y2="60" stroke="white" strokeWidth="1"/>
          <line x1="80"  y1="60" x2="140" y2="60" stroke="white" strokeWidth="1"/>
          <line x1="140" y1="60" x2="140" y2="100" stroke="white" strokeWidth="1"/>
          <circle cx="10"  cy="20"  r="3" fill="white"/>
          <circle cx="200" cy="20"  r="3" fill="white"/>
          <circle cx="200" cy="80"  r="3" fill="white"/>
          <circle cx="260" cy="80"  r="3" fill="white"/>
          <circle cx="80"  cy="20"  r="2" fill="white"/>
          <circle cx="80"  cy="60"  r="2" fill="white"/>
          <circle cx="140" cy="60"  r="2" fill="white"/>
          <circle cx="140" cy="100" r="2" fill="white"/>
        </svg>

        {/* Header content */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 32px 20px" }}>
          {/* Logo + name */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <polygon points="24,2 44,13 44,35 24,46 4,35 4,13" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
              <circle cx="24" cy="2"  r="2" fill="rgba(255,255,255,0.4)"/>
              <circle cx="44" cy="13" r="2" fill="rgba(255,255,255,0.4)"/>
              <circle cx="44" cy="35" r="2" fill="rgba(255,255,255,0.4)"/>
              <circle cx="24" cy="46" r="2" fill="rgba(255,255,255,0.4)"/>
              <circle cx="4"  cy="35" r="2" fill="rgba(255,255,255,0.4)"/>
              <circle cx="4"  cy="13" r="2" fill="rgba(255,255,255,0.4)"/>
              <path d="M18.5 19.5 C18.5 18 19.5 17 21.5 17 C23.5 17 24.5 18 24.5 19.5 C24.5 21 23 21.8 21 22.5 C19 23.2 17.5 24.2 17.5 26 C17.5 27.8 18.8 29 21 29 C23.2 29 24.5 27.8 24.5 26.2"
                stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
              <path d="M25.5 17 L29.5 27 L33.5 17"
                stroke="rgba(255,255,255,0.9)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
            <div>
              <div style={{ color: "white", fontWeight: 800, fontSize: "22px", letterSpacing: "-0.5px", lineHeight: 1 }}>
                Saivira
              </div>
              <div style={{ color: "rgba(199,210,254,0.95)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 600, marginTop: "3px" }}>
                Technologies
              </div>
            </div>
          </div>

          {/* Contact block top-right */}
          <div style={{ textAlign: "right" }}>
            {[
              "(616) 287-5662",
              "info@saivira.com",
              "www.saivira.com",
            ].map((line) => (
              <div key={line} style={{ color: "rgba(224,231,255,0.9)", fontSize: "9px", lineHeight: "1.8", fontWeight: 400 }}>
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Address strip */}
        <div
          style={{
            background: "rgba(0,0,0,0.2)",
            padding: "7px 32px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span style={{ color: "rgba(199,210,254,0.7)", fontSize: "8px" }}>📍</span>
          <span style={{ color: "rgba(224,231,255,0.85)", fontSize: "8.5px", letterSpacing: "0.3px" }}>
            6140 28th St SE, Suite #225 · Grand Rapids, MI 49546
          </span>
        </div>
      </div>

      {/* ── THIN ACCENT LINE ───────────────────────────────────── */}
      <div style={{ height: "3px", background: "linear-gradient(90deg, #4f46e5, #0ea5e9, transparent)" }} />

      {/* ── BODY ───────────────────────────────────────────────── */}
      <div style={{ padding: "32px 36px", flex: 1 }}>
        {/* Date */}
        <div style={{ fontSize: "10px", color: "#6b7280", marginBottom: "24px", fontWeight: 500 }}>
          {today}
        </div>

        {/* Recipient block */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ fontSize: "10px", color: "#374151", lineHeight: "1.8" }}>
            [Recipient Name]<br/>
            [Title / Position]<br/>
            [Company Name]<br/>
            [Address Line 1]<br/>
            [City, State ZIP]
          </div>
        </div>

        {/* Subject line */}
        <div style={{ marginBottom: "20px" }}>
          <span style={{ fontSize: "10px", fontWeight: 700, color: "#1e1b4b" }}>Re: </span>
          <span style={{ fontSize: "10px", color: "#374151" }}>[Subject of Letter]</span>
        </div>

        {/* Salutation */}
        <div style={{ fontSize: "10px", color: "#374151", marginBottom: "14px" }}>
          Dear [Name],
        </div>

        {/* Body paragraphs */}
        {[
          "We are pleased to reach out to you on behalf of Saivira Technologies, a leading IT consulting and staffing firm headquartered in Grand Rapids, Michigan. We specialize in connecting businesses with top-tier technology professionals and delivering end-to-end software solutions.",
          "Our areas of expertise include IT staffing and recruitment, Java and Python software development, data engineering and analytics, cloud infrastructure, cybersecurity consulting, and business intelligence. We serve clients across healthcare, finance, manufacturing, retail, and several other industries.",
          "[Your letter body continues here. Describe the purpose of your correspondence, the specific services or opportunities you are presenting, any relevant background information, and the action you would like the recipient to take.]",
          "We would welcome the opportunity to discuss how Saivira Technologies can support your organization's technology goals. Please do not hesitate to contact us at (616) 287-5662 or via email at info@saivira.com.",
        ].map((para, i) => (
          <p key={i} style={{ fontSize: "10px", color: "#374151", lineHeight: "1.75", marginBottom: "14px", textAlign: "justify" }}>
            {para}
          </p>
        ))}

        {/* Closing */}
        <div style={{ marginTop: "24px", fontSize: "10px", color: "#374151" }}>
          Sincerely,
        </div>
        <div style={{ marginTop: "40px", fontSize: "10px", color: "#374151" }}>
          <div style={{ fontWeight: 700, color: "#1e1b4b" }}>Ravi Kumar</div>
          <div style={{ color: "#6b7280", marginTop: "2px" }}>Founder &amp; Managing Director</div>
          <div style={{ color: "#6b7280" }}>Saivira Technologies</div>
          <div style={{ color: "#6366f1", marginTop: "2px" }}>(616) 287-5662 · info@saivira.com</div>
        </div>
      </div>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <div
        style={{
          borderTop: "1px solid #e5e7eb",
          padding: "10px 36px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#f9fafb",
        }}
      >
        <div style={{ fontSize: "7.5px", color: "#9ca3af" }}>
          Saivira Technologies · 6140 28th St SE, STE #225 · Grand Rapids, MI 49546
        </div>
        <div
          style={{
            fontSize: "7.5px",
            color: "#6366f1",
            fontWeight: 600,
            letterSpacing: "0.5px",
          }}
        >
          IT Staffing · Software · Data Engineering
        </div>
        {/* Footer logo watermark */}
        <svg width="20" height="20" viewBox="0 0 48 48" fill="none" style={{ opacity: 0.3 }}>
          <polygon points="24,2 44,13 44,35 24,46 4,35 4,13" fill="#4f46e5"/>
          <path d="M18.5 19.5 C18.5 18 19.5 17 21.5 17 C23.5 17 24.5 18 24.5 19.5 C24.5 21 23 21.8 21 22.5 C19 23.2 17.5 24.2 17.5 26 C17.5 27.8 18.8 29 21 29 C23.2 29 24.5 27.8 24.5 26.2"
            stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
          <path d="M25.5 17 L29.5 27 L33.5 17"
            stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      </div>
    </div>
  );
}
