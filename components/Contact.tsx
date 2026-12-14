"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "", email: "", company: "", phone: "", service: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate form submission — replace with real endpoint (Formspree, Resend, etc.)
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-600 tracking-widest uppercase">
            Get In Touch
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">
            Let's Start a Conversation
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            Whether you need a team, a talent, or a technology solution — Saivira is ready.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex gap-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex-shrink-0 flex items-center justify-center text-indigo-600 text-xl">
                📍
              </div>
              <div>
                <div className="font-bold text-gray-900 mb-1">Our Office</div>
                <div className="text-gray-600 text-sm leading-relaxed">
                  6140 28th St SE, STE #225<br />
                  Grand Rapids, MI 49546
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex gap-4">
              <div className="w-12 h-12 bg-sky-100 rounded-xl flex-shrink-0 flex items-center justify-center text-sky-600 text-xl">
                📞
              </div>
              <div>
                <div className="font-bold text-gray-900 mb-1">Call Us</div>
                <a
                  href="tel:6162875662"
                  className="text-indigo-600 font-semibold text-lg hover:text-indigo-700"
                >
                  (616) 287-5662
                </a>
                <div className="text-xs text-gray-400 mt-0.5">Mon–Fri · 8 AM – 6 PM ET</div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex gap-4">
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex-shrink-0 flex items-center justify-center text-violet-600 text-xl">
                ✉️
              </div>
              <div>
                <div className="font-bold text-gray-900 mb-1">Email Us</div>
                <a
                  href="mailto:info@saivira.com"
                  className="text-indigo-600 font-medium hover:text-indigo-700 text-sm"
                >
                  info@saivira.com
                </a>
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-48">
              <iframe
                title="Saivira Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2921.5!2d-85.5679!3d42.9114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDU0JzQxLjAiTiA4NcKwMzQnMDQuNCJX!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            {status === "sent" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl mb-4">✅</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Received!</h3>
                <p className="text-gray-500 max-w-xs">
                  Thank you for reaching out. A Saivira team member will get back to you within 1 business day.
                </p>
                <button
                  onClick={() => { setStatus("idle"); setForm({ name:"",email:"",company:"",phone:"",service:"",message:"" }); }}
                  className="mt-6 btn-outline"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                    <input
                      name="name" required value={form.name} onChange={handleChange}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                    <input
                      type="email" name="email" required value={form.email} onChange={handleChange}
                      placeholder="jane@company.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Company</label>
                    <input
                      name="company" value={form.company} onChange={handleChange}
                      placeholder="Acme Corp"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                    <input
                      name="phone" value={form.phone} onChange={handleChange}
                      placeholder="(616) 000-0000"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Interested In</label>
                  <select
                    name="service" value={form.service} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white"
                  >
                    <option value="">— Select a service —</option>
                    <option>IT Staffing & Recruitment</option>
                    <option>Java Development</option>
                    <option>Python Development</option>
                    <option>Data Engineering</option>
                    <option>Cloud Solutions</option>
                    <option>Business Intelligence</option>
                    <option>Cybersecurity</option>
                    <option>Mobile & Web Development</option>
                    <option>Other / Not Sure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                  <textarea
                    name="message" required value={form.message} onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your project, timeline, or what roles you're looking to fill..."
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full btn-primary justify-center py-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  We respond within 1 business day. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
