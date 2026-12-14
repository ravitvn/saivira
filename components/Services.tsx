const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "IT Staffing & Recruitment",
    desc: "We source, vet, and place top IT professionals — permanent hires, contract, and contract-to-hire. Roles filled in days, not months.",
    tags: ["Contract", "Full-Time", "C2H"],
    color: "indigo",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "Java Development",
    desc: "Enterprise-grade Java/Spring Boot applications. Microservices, REST APIs, Kafka integrations — built for scale and reliability.",
    tags: ["Spring Boot", "Microservices", "Kafka"],
    color: "sky",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0 0h18" />
      </svg>
    ),
    title: "Python Development",
    desc: "From automation scripts to AI-powered backends. Django, FastAPI, ML pipelines, and data processing workflows.",
    tags: ["Django", "FastAPI", "ML/AI"],
    color: "violet",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
    title: "Data Engineering",
    desc: "Build robust data pipelines, warehouses, and lakes. Apache Spark, dbt, Airflow, Snowflake, Databricks, and more.",
    tags: ["Spark", "dbt", "Snowflake"],
    color: "emerald",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    title: "Cloud Solutions",
    desc: "AWS, Azure, and GCP architecture, migration, and optimization. Infrastructure as Code, CI/CD, and DevOps best practices.",
    tags: ["AWS", "Azure", "GCP"],
    color: "cyan",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Business Intelligence",
    desc: "Turn raw data into executive dashboards and actionable insights. Power BI, Tableau, Looker, and custom analytics platforms.",
    tags: ["Power BI", "Tableau", "Looker"],
    color: "orange",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Cybersecurity",
    desc: "Vulnerability assessments, penetration testing, security audits, and compliance consulting for HIPAA, SOC 2, and ISO 27001.",
    tags: ["HIPAA", "SOC 2", "Pen Testing"],
    color: "red",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Mobile & Web Development",
    desc: "Full-stack web applications and native/cross-platform mobile apps using React, Next.js, React Native, and Flutter.",
    tags: ["React", "Next.js", "React Native"],
    color: "pink",
  },
];

const colorMap: Record<string, string> = {
  indigo:  "bg-indigo-50  text-indigo-700  border-indigo-100",
  sky:     "bg-sky-50     text-sky-700     border-sky-100",
  violet:  "bg-violet-50  text-violet-700  border-violet-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  cyan:    "bg-cyan-50    text-cyan-700    border-cyan-100",
  orange:  "bg-orange-50  text-orange-700  border-orange-100",
  red:     "bg-red-50     text-red-700     border-red-100",
  pink:    "bg-pink-50    text-pink-700    border-pink-100",
};

const iconBgMap: Record<string, string> = {
  indigo:  "bg-indigo-100  text-indigo-600",
  sky:     "bg-sky-100     text-sky-600",
  violet:  "bg-violet-100  text-violet-600",
  emerald: "bg-emerald-100 text-emerald-600",
  cyan:    "bg-cyan-100    text-cyan-600",
  orange:  "bg-orange-100  text-orange-600",
  red:     "bg-red-100     text-red-600",
  pink:    "bg-pink-100    text-pink-600",
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-600 tracking-widest uppercase">
            What We Do
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">
            Services & Expertise
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            From talent acquisition to full-scale software delivery — Saivira brings the right skills
            to every project.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div key={s.title} className="card group cursor-default">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconBgMap[s.color]}`}>
                {s.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-base leading-snug">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className={`text-xs font-medium px-2 py-0.5 rounded-full border ${colorMap[s.color]}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
