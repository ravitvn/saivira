import Logo from "./Logo";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-indigo-800 to-sky-900" />

      {/* Animated grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing blobs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-sky-500/20 rounded-full blur-3xl" />

      {/* Circuit dots decorative */}
      <div className="absolute top-32 right-16 opacity-20">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-4 mb-4">
            {[...Array(5)].map((_, j) => (
              <div key={j} className="w-1 h-1 rounded-full bg-white" />
            ))}
          </div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white/90 text-sm font-medium px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Grand Rapids, MI · Hiring Now
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Your Trusted{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-indigo-300">
              IT Partner
            </span>{" "}
            for Growth
          </h1>

          <p className="text-xl text-indigo-100 leading-relaxed mb-10 max-w-2xl">
            Saivira LLC connects businesses with top-tier IT professionals and
            delivers end-to-end technology solutions — from staffing to software
            development, data engineering, and cloud transformation.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#services" className="btn-primary text-base px-8 py-4">
              Explore Services
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-200 text-base"
            >
              Contact Us
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 flex flex-wrap gap-10">
            {[
              { value: "50+", label: "Clients Served" },
              { value: "200+", label: "Placements Made" },
              { value: "10+", label: "Years Experience" },
              { value: "95%", label: "Client Retention" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-white">{s.value}</div>
                <div className="text-sm text-indigo-200 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
