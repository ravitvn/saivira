const reasons = [
  {
    num: "01",
    title: "Pre-Vetted Talent Pool",
    desc: "We maintain a live network of 500+ screened IT professionals ready to onboard quickly. No cold searches — just qualified candidates.",
    icon: "👥",
  },
  {
    num: "02",
    title: "Technical Depth",
    desc: "Our team includes engineers and architects who evaluate candidates on real technical merit — not just resumes and buzzwords.",
    icon: "🔬",
  },
  {
    num: "03",
    title: "Midwest Values, National Reach",
    desc: "Based in Grand Rapids, we operate with Midwest work ethic and honesty while placing talent coast to coast.",
    icon: "🗺️",
  },
  {
    num: "04",
    title: "End-to-End Delivery",
    desc: "Beyond staffing, we build products. Same vendor for talent, development, QA, and DevOps — fewer handoffs, faster delivery.",
    icon: "🚀",
  },
  {
    num: "05",
    title: "Transparent Pricing",
    desc: "No hidden fees. Clear rate cards, honest timelines, and flexible engagement models — W2, 1099, or project-based.",
    icon: "💎",
  },
  {
    num: "06",
    title: "Dedicated Account Management",
    desc: "Every client gets a dedicated point of contact who understands your business, tech stack, and hiring culture.",
    icon: "🤝",
  },
];

const process = [
  { step: "1", title: "Discovery Call",   desc: "We learn your stack, culture, and exact needs in 30 minutes." },
  { step: "2", title: "Talent Match",      desc: "We present pre-screened candidates or a project proposal within 48 hours." },
  { step: "3", title: "Interview & Select",desc: "You interview your top picks. We handle scheduling and feedback." },
  { step: "4", title: "Onboard & Deliver", desc: "Fast onboarding with ongoing support — we stay engaged for the duration." },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-600 tracking-widest uppercase">
            The Saivira Difference
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">
            Why Companies Choose Us
          </h2>
        </div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {reasons.map((r) => (
            <div key={r.num} className="group p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-indigo-50 hover:border-indigo-200 transition-all duration-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <span className="text-3xl">{r.icon}</span>
                </div>
                <div>
                  <span className="text-xs font-bold text-indigo-400">{r.num}</span>
                  <h3 className="font-bold text-gray-900 mt-0.5 mb-2">{r.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process */}
        <div className="bg-gradient-to-br from-indigo-900 to-sky-800 rounded-3xl p-10 md:p-14 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold">How We Work</h3>
            <p className="text-indigo-200 mt-2">From first call to first day — here's our proven process.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <div key={p.step} className="relative text-center">
                {/* Connector line */}
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-1/2 w-full h-0.5 bg-white/20" />
                )}
                <div className="relative inline-flex w-10 h-10 bg-white/20 backdrop-blur rounded-full items-center justify-center text-white font-bold text-lg mb-4 border border-white/30">
                  {p.step}
                </div>
                <h4 className="font-bold text-white mb-2">{p.title}</h4>
                <p className="text-sm text-indigo-200 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
