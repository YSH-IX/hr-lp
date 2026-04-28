import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, Users, Briefcase, Shield, HeartHandshake, TrendingUp,
  CheckCircle, ArrowRight, ChevronDown
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const services = [
  {
    icon: Search,
    title: 'Executive Search',
    desc: 'We specialize in identifying and placing top-tier leadership and C-suite professionals. Our executive search process is confidential, thorough, and focused on long-term fit.',
    features: ['C-suite & Director level placements', 'Confidential search process', 'Cultural fit assessment', 'Leadership evaluation framework', 'Reference checks & verification'],
  },
  {
    icon: Users,
    title: 'Permanent Staffing',
    desc: 'End-to-end recruitment for permanent roles across all industries. We handle everything from job profiling to onboarding, ensuring you find the perfect team member.',
    features: ['Full-cycle recruitment', 'Role profiling & JD creation', 'Multi-channel sourcing', 'Skills assessment', 'Offer & onboarding support'],
  },
  {
    icon: Briefcase,
    title: 'Contract Staffing',
    desc: 'Flexible staffing solutions for project-based, seasonal, or interim requirements. We deploy qualified professionals rapidly to meet your dynamic business needs.',
    features: ['Rapid deployment capability', 'Project-based contracts', 'Interim management', 'Payroll management included', 'Compliance & documentation'],
  },
  {
    icon: Shield,
    title: 'Background Verification',
    desc: 'Comprehensive candidate background checks covering employment history, education, criminal records, and references to ensure trustworthy hires.',
    features: ['Employment history verification', 'Education credential check', 'Criminal record screening', 'Reference checks', 'Address & identity verification'],
  },
  {
    icon: HeartHandshake,
    title: 'HR Consulting',
    desc: 'Strategic HR advisory services that help you build the right people systems, policies, and culture to attract, retain, and grow great talent.',
    features: ['HR policy development', 'Org structure design', 'Compensation benchmarking', 'Performance management setup', 'Employee engagement strategy'],
  },
  {
    icon: TrendingUp,
    title: 'Payroll Management',
    desc: 'End-to-end payroll processing and statutory compliance management, freeing your HR team to focus on strategic priorities instead of administrative tasks.',
    features: ['Monthly payroll processing', 'PF, ESI, TDS compliance', 'Payslip generation', 'Full & final settlement', 'Statutory reporting'],
  },
]

const faqs = [
  { q: 'How long does the recruitment process typically take?', a: 'For most roles, we present shortlisted candidates within 5–10 working days. Executive search can take 3–6 weeks depending on the seniority and specificity of the role.' },
  { q: 'What industries do you specialize in?', a: 'We serve 20+ industries including IT & Technology, Manufacturing, BFSI, Healthcare, FMCG, Real Estate, and more across the NCR region and beyond.' },
  { q: 'Do you offer a replacement guarantee?', a: 'Yes. We offer a 90-day replacement guarantee on all permanent placements at no additional cost if the hired candidate leaves within that period.' },
  { q: 'What is your fee structure?', a: 'Our fees are typically a percentage of the candidate\'s CTC for permanent roles. For contract staffing, we work on a cost-plus model. Contact us for a detailed proposal.' },
  { q: 'Can you handle bulk hiring requirements?', a: 'Absolutely. We have the infrastructure and network to manage bulk hiring drives for manufacturing, retail, and other sectors requiring large-scale staffing.' },
]

function FAQ({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-navy-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-navy-50 transition-colors"
      >
        <span className="font-body font-semibold text-navy-800 text-sm pr-4">{q}</span>
        <ChevronDown className={`w-4 h-4 text-navy-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-48' : 'max-h-0'}`}>
        <p className="px-6 py-4 text-navy-500 text-sm leading-relaxed bg-navy-50 border-t border-navy-100">{a}</p>
      </div>
    </div>
  )
}

export default function Services() {
  useReveal()
  return (
    <main className="pt-18">
      {/* Hero */}
      <section className="bg-gradient-hero pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-navy-400 text-xs font-mono tracking-widest uppercase mb-4">Our Services</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Comprehensive HR solutions for <span className="italic text-sky-300">every need</span>
          </h1>
          <p className="text-navy-200 text-lg leading-relaxed max-w-2xl mx-auto">
            From executive search to payroll management, we offer end-to-end HR services designed to help your business grow efficiently.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc, features }, i) => (
              <div
                key={title}
                className="reveal bg-navy-50 border border-navy-100 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:bg-navy-600 transition-colors">
                  <Icon className="w-6 h-6 text-navy-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-body font-bold text-navy-800 text-lg mb-2">{title}</h3>
                <p className="text-navy-500 text-sm leading-relaxed mb-4">{desc}</p>
                <ul className="space-y-2">
                  {features.map(f => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-navy-600 text-xs">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-section">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12 reveal">
            <p className="text-navy-500 text-xs font-mono tracking-widest uppercase mb-4">FAQ</p>
            <h2 className="font-display text-3xl font-bold text-navy-900">Frequently asked questions</h2>
          </div>
          <div className="space-y-3 reveal">
            {faqs.map(faq => <FAQ key={faq.q} {...faq} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-700">
        <div className="max-w-2xl mx-auto px-6 text-center reveal">
          <h2 className="font-display text-3xl font-bold text-white mb-4">Ready to find your next great hire?</h2>
          <p className="text-navy-200 mb-8">Contact us today for a free consultation and let's discuss your hiring needs.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-navy-800 font-semibold rounded-full hover:bg-sky-50 transition-all hover:-translate-y-0.5 group">
            Get Free Consultation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  )
}
