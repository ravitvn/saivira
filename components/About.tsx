const values = [
  {
    icon: "🎯",
    title: "Client-First Mindset",
    desc: "Every engagement starts with understanding your goals — not pushing a solution.",
  },
  {
    icon: "⚡",
    title: "Speed & Agility",
    desc: "Rapid talent placement and iterative delivery keep your projects on schedule.",
  },
  {
    icon: "🔒",
    title: "Quality Assurance",
    desc: "Rigorous vetting and code review processes ensure only the best talent and code.",
  },
  {
    icon: "🤝",
    title: "Long-Term Partnership",
    desc: "We build relationships, not transactions — your success is our success.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — visual */}
          <div className="relative">
            {/* Main card */}
            <div className="relative bg-gradient-to-br from-indigo-600 to-sky-500 rounded-3xl p-8 text-white shadow-2xl shadow-indigo-500/30">
              <div className="text-6xl mb-4">🏢</div>
              <h3 className="text-2xl font-bold mb-3">Headquartered in Grand Rapids, MI</h3>
              <p className="text-indigo-100 leading-relaxed">
                Serving clients across the Midwest and nationwide with a local commitment
                to quality, trust, and results.
              </p>

              {/* Stats inside card */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                {[
                  { v: "2015", l: "Founded" },
                  { v: "30+", l: "Active Clients" },
                  { v: "150+", l: "Professionals Placed" },
                  { v: "12", l: "Tech Domains" },
                ].map((s) => (
                  <div key={s.l} className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold">{s.v}</div>
                    <div className="text-xs text-indigo-200 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-gray-100">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">✅</div>
              <div>
                <div className="font-bold text-gray-900 text-sm">W2 & Corp-to-Corp</div>
                <div className="text-xs text-gray-500">Flexible engagements</div>
              </div>
            </div>

            {/* Decorative dot grid */}
            <div className="absolute -top-6 -left-6 w-24 h-24 opacity-20">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  {[...Array(4)].map((_, j) => (
                    <div key={j} className="w-2 h-2 rounded-full bg-indigo-500" />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Right — text */}
          <div>
            <span className="text-sm font-semibold text-indigo-600 tracking-widest uppercase">
              About Saivira
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Technology Talent,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-sky-500">
                Delivered Right
              </span>
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed text-lg">
              Saivira LLC is an IT consulting firm based in Grand Rapids, Michigan.
              We bridge the gap between businesses and skilled technology professionals —
              helping companies build, scale, and maintain their engineering teams with
              confidence.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Whether you need a Java architect, a data engineer, a full DevOps team, or a
              complete software product built from scratch — Saivira brings the right people
              and processes to make it happen quickly and reliably.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {values.map((v) => (
                <div key={v.title} className="flex gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <span className="text-2xl flex-shrink-0">{v.icon}</span>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{v.title}</div>
                    <div className="text-xs text-gray-500 mt-1 leading-relaxed">{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="btn-primary">
                Work With Us
              </a>
              <a href="#services" className="btn-outline">
                Our Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
