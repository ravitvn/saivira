import Logo from "./Logo";

const footerLinks = {
  Services: [
    "IT Staffing",
    "Java Development",
    "Python Development",
    "Data Engineering",
    "Cloud Solutions",
    "Business Intelligence",
    "Cybersecurity",
  ],
  Company: [
    "About Us",
    "Why Saivira",
    "Industries",
    "Careers",
    "Blog",
  ],
  Contact: [
    "6140 28th St SE, STE #225",
    "Grand Rapids, MI 49546",
    "(616) 287-5662",
    "info@saivira.com",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo size={40} withText light />
            <p className="mt-5 text-gray-400 text-sm leading-relaxed max-w-xs">
              Saivira Technologies is a Grand Rapids–based IT consulting firm
              delivering expert staffing, software development, data engineering,
              and technology solutions across the United States.
            </p>
            {/* Social icons */}
            <div className="mt-6 flex gap-3">
              {[
                { label: "LinkedIn", href: "#",
                  icon: <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z"/> },
                { label: "Twitter", href: "#",
                  icon: <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
                {heading}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    {heading === "Contact" ? (
                      <span className="text-sm text-gray-400">{item}</span>
                    ) : (
                      <a
                        href="#"
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {item}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <span>© {new Date().getFullYear()} Saivira Technologies. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
