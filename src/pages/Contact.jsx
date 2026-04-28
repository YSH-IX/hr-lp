import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['Office No-12, Sumedha Buildings (RDC)', 'RDC Rajnagar, Ghaziabad – 201001', 'Uttar Pradesh, India'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['M: 8287919256', 'PH: 0120-4777426'],
    links: ['tel:8287919256', 'tel:01204777426'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['info@skillwingshr.com', 'hr@skillwingshr.com'],
    links: ['mailto:info@skillwingshr.com', 'mailto:hr@skillwingshr.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon – Sat: 9:30 AM – 6:30 PM', 'Sunday: Closed'],
  },
]

const services = [
  'Permanent Staffing', 'Contract Staffing', 'Executive Search',
  'HR Consulting', 'Payroll Management', 'Background Verification', 'Other',
]

export default function Contact() {
  useReveal()
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <main className="pt-18">
      {/* Hero */}
      <section className="bg-gradient-hero pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-navy-400 text-xs font-mono tracking-widest uppercase mb-4">Contact Us</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Let's find your <span className="italic text-sky-300">perfect hire</span>
          </h1>
          <p className="text-navy-200 text-lg leading-relaxed max-w-2xl mx-auto">
            Reach out to us for a free consultation. Our team is ready to understand your requirements and craft the ideal recruitment strategy for your business.
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="py-20 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Info column */}
            <div className="lg:col-span-2 space-y-5">
              {contactInfo.map(({ icon: Icon, title, lines, links }, i) => (
                <div key={title} className="reveal bg-white border border-navy-100 rounded-2xl p-5 hover:shadow-md transition-all"
                  style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-navy-600 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-body font-bold text-navy-800 text-sm mb-1">{title}</h3>
                      {lines.map((line, j) => (
                        links?.[j] ? (
                          <a key={j} href={links[j]} className="block text-navy-500 text-sm hover:text-navy-700 transition-colors">{line}</a>
                        ) : (
                          <p key={j} className="text-navy-500 text-sm">{line}</p>
                        )
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Map embed placeholder */}
              <div className="reveal bg-white border border-navy-100 rounded-2xl overflow-hidden h-48">
                <iframe
                  title="Office Location"
                  src="https://maps.google.com/maps?q=RDC+Rajnagar+Ghaziabad&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-3 reveal">
              <div className="bg-white border border-navy-100 rounded-2xl p-8 shadow-sm">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="font-display text-2xl font-bold text-navy-800 mb-2">Message Sent!</h3>
                    <p className="text-navy-500">Thank you for reaching out. Our team will contact you within 24 hours.</p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', company: '', service: '', message: '' }) }}
                      className="mt-6 text-navy-600 text-sm font-semibold hover:text-navy-800 transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-2xl font-bold text-navy-800 mb-1">Get a Free Consultation</h2>
                    <p className="text-navy-400 text-sm mb-6">Fill the form below and we'll get back to you within 24 hours.</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-navy-600 text-xs font-semibold mb-1.5 uppercase tracking-wide">Full Name *</label>
                          <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Your full name"
                            className="w-full px-4 py-2.5 border border-navy-200 rounded-xl text-sm text-navy-800 placeholder-navy-300 focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-navy-600 text-xs font-semibold mb-1.5 uppercase tracking-wide">Email *</label>
                          <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="your@email.com"
                            className="w-full px-4 py-2.5 border border-navy-200 rounded-xl text-sm text-navy-800 placeholder-navy-300 focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-navy-600 text-xs font-semibold mb-1.5 uppercase tracking-wide">Phone Number</label>
                          <input
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 XXXXXXXXXX"
                            className="w-full px-4 py-2.5 border border-navy-200 rounded-xl text-sm text-navy-800 placeholder-navy-300 focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-navy-600 text-xs font-semibold mb-1.5 uppercase tracking-wide">Company Name</label>
                          <input
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="Your company"
                            className="w-full px-4 py-2.5 border border-navy-200 rounded-xl text-sm text-navy-800 placeholder-navy-300 focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 uppercase tracking-wide">Service Required</label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 border border-navy-200 rounded-xl text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all bg-white"
                        >
                          <option value="">Select a service...</option>
                          {services.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 uppercase tracking-wide">Message *</label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          required
                          rows={4}
                          placeholder="Tell us about your hiring requirements..."
                          className="w-full px-4 py-2.5 border border-navy-200 rounded-xl text-sm text-navy-800 placeholder-navy-300 focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 px-7 py-3.5 bg-navy-700 hover:bg-navy-800 disabled:bg-navy-400 text-white font-semibold rounded-xl transition-all hover:shadow-lg"
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Sending...
                          </span>
                        ) : (
                          <>Send Message <Send className="w-4 h-4" /></>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
