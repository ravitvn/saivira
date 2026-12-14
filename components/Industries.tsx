const industries = [
  { icon: "🏥", name: "Healthcare & MedTech",    desc: "EHR, HIPAA-compliant platforms, telehealth, medical device software" },
  { icon: "🏦", name: "Banking & FinTech",         desc: "Payment systems, risk analytics, trading platforms, RegTech" },
  { icon: "🚗", name: "Automotive & Manufacturing",desc: "IoT, embedded systems, MES, supply chain digitization" },
  { icon: "🛒", name: "Retail & eCommerce",         desc: "Order management, personalization, inventory & logistics systems" },
  { icon: "🎓", name: "EdTech",                     desc: "LMS platforms, adaptive learning, student analytics dashboards" },
  { icon: "📡", name: "Telecom",                    desc: "Network monitoring, billing systems, OSS/BSS transformation" },
  { icon: "🏗️", name: "Real Estate & PropTech",     desc: "Property management platforms, CRM integration, MLS data pipelines" },
  { icon: "⚡", name: "Energy & Utilities",          desc: "Smart grid, SCADA integration, predictive maintenance analytics" },
];

const techStack = [
  "Java", "Python", "Spring Boot", "React", "Next.js", "Node.js",
  "Apache Spark", "Kafka", "dbt", "Airflow", "Snowflake", "Databricks",
  "AWS", "Azure", "GCP", "Kubernetes", "Docker", "Terraform",
  "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "GraphQL", "FastAPI",
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-600 tracking-widest uppercase">
            Who We Serve
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">
            Industries We Power
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Saivira has delivered solutions across a wide range of sectors —
            bringing deep domain knowledge to every engagement.
          </p>
        </div>

        {/* Industry grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {industries.map((ind) => (
            <div
              key={ind.name}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
            >
              <div className="text-3xl mb-3">{ind.icon}</div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">{ind.name}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{ind.desc}</p>
            </div>
          ))}
        </div>

        {/* Tech stack marquee */}
        <div className="text-center mb-8">
          <span className="text-sm font-semibold text-gray-400 tracking-widest uppercase">
            Technologies We Work With
          </span>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-3 flex-wrap justify-center">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm hover:border-indigo-300 hover:text-indigo-700 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
