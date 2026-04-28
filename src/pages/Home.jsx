import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Users, Clock, Award, TrendingUp, CheckCircle,
  Star, ChevronRight, Building2, Briefcase, Search, Shield,
  HeartHandshake, Phone, MapPin
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

// ── Stat counter ──────────────────────────────────────────────
function Counter({ end, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const step = Math.ceil(end / 60)
        const timer = setInterval(() => {
          start += step
          if (start >= end) { setCount(end); clearInterval(timer) }
          else setCount(start)
        }, 25)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end])

  return <span ref={ref}>{count}{suffix}</span>
}

// ── Partner logos marquee ──────────────────────────────────────
const partners = [
  'Infosys', 'Wipro', 'HCL Tech', 'Tech Mahindra', 'Cognizant',
  'Capgemini', 'Accenture', 'TCS', 'L&T Infotech', 'Mphasis',
]

// ── Testimonials ───────────────────────────────────────────────
const testimonials = [
  {
    name: 'Rajesh Sharma',
    title: 'HR Manager, TechCorp India',
    text: 'Skill Wings HR Solution transformed our hiring process. We found highly qualified candidates in record time and the quality of hires has been exceptional.',
    rating: 5,
    type: 'Corporation',
  },
  {
    name: 'Priya Mehta',
    title: 'CEO, StartupHub Noida',
    text: 'Their team understood our startup culture perfectly and helped us build an amazing core team from scratch. Highly professional and reliable service.',
    rating: 5,
    type: 'Startup',
  },
  {
    name: 'Amit Verma',
    title: 'Director, Verma Enterprises',
    text: 'We\'ve been partnering with Skill Wings for 2 years now. Their extensive network and deep industry knowledge make them our go-to recruitment partner.',
    rating: 5,
    type: 'SME',
  },
]

// ── Services preview ───────────────────────────────────────────
const services = [
  {
    icon: Search,
    title: 'Executive Search',
    desc: 'Identifying and placing top-tier leadership and C-suite professionals who drive your business forward.',
  },
  {
    icon: Users,
    title: 'Permanent Staffing',
    desc: 'End-to-end recruitment for permanent roles across all industries, ensuring the perfect cultural fit.',
  },
  {
    icon: Briefcase,
    title: 'Contract Staffing',
    desc: 'Flexible staffing solutions for project-based or seasonal requirements with qualified professionals.',
  },
  {
    icon: Shield,
    title: 'Background Verification',
    desc: 'Comprehensive candidate background checks to ensure trustworthy and verified hires every time.',
  },
  {
    icon: HeartHandshake,
    title: 'HR Consulting',
    desc: 'Strategic HR advisory and policy development that aligns your people strategy with business goals.',
  },
  {
    icon: TrendingUp,
    title: 'Payroll Management',
    desc: 'Streamlined payroll processing and compliance management, freeing your team to focus on growth.',
  },
]

// ── Process steps ──────────────────────────────────────────────
const steps = [
  { num: '01', title: 'Understand Your Needs', desc: 'We begin by deeply understanding your business culture, workforce requirements, and hiring goals.' },
  { num: '02', title: 'Craft a Strategy', desc: 'We design a tailored recruitment strategy to attract and identify candidates who truly fit your role.' },
  { num: '03', title: 'Match & Screen', desc: 'Our experts shortlist, interview, and rigorously screen candidates using our proven methodology.' },
  { num: '04', title: 'Seamless Onboarding', desc: 'We support offer negotiation and onboarding to ensure a smooth transition for your new hire.' },
]

export default function Home() {
  useReveal()

  return (
    <main>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden noise-bg">
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Gradient orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-navy-600 rounded-full blur-[120px] opacity-30" />
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-blue-500 rounded-full blur-[100px] opacity-20" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-navy-500/50 bg-navy-800/50 mb-6 animate-fade-in">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sky-light text-xs font-mono tracking-wider">250+ Trusted Partners</span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight mb-6 animate-fade-up">
                Recruitment process with{' '}
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-300">
                  smart solutions.
                </span>
              </h1>

              <p className="text-navy-200 text-lg leading-relaxed mb-8 max-w-lg animate-fade-up animate-delay-200">
                Skill Wings HR Solution is your trusted partner in recruitment — offering personalized HR solutions that connect top talent with the right opportunities across Ghaziabad and NCR.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animate-delay-300">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-navy-800 font-semibold rounded-full hover:bg-sky-50 transition-all hover:shadow-xl hover:-translate-y-0.5 group"
                >
                  Free Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all"
                >
                  Explore Services
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Proof */}
              <div className="mt-10 flex items-center gap-4 animate-fade-up animate-delay-400">
                <div className="flex -space-x-3">
                  {['S', 'R', 'A', 'P'].map((l, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full border-2 border-navy-900 flex items-center justify-center text-xs font-bold text-white"
                      style={{ backgroundColor: ['#1e3a8a', '#2563eb', '#3b82f6', '#60a5fa'][i] }}
                    >
                      {l}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-navy-300 text-xs">Trusted by 1,000+ businesses</p>
                </div>
              </div>
            </div>

            {/* Right — floating cards */}
            <div className="hidden lg:block relative animate-slide-left">
              <div className="relative">
                {/* Main card */}
                <div className="glass border border-white/20 rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-navy-600 flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-navy-800 font-semibold text-sm">Successfully connected</p>
                      <p className="text-navy-500 text-xs">over 1,000 businesses</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Placements', value: '5,000+' },
                      { label: 'Partners', value: '250+' },
                      { label: 'Industries', value: '20+' },
                      { label: 'Success Rate', value: '94%' },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-navy-50 rounded-xl p-3">
                        <p className="text-navy-800 font-bold text-xl font-mono">{value}</p>
                        <p className="text-navy-500 text-xs mt-0.5">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 glass border border-white/30 rounded-xl px-4 py-2 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-green-600" />
                    <span className="text-navy-800 text-xs font-semibold">30% Faster Hiring</span>
                  </div>
                </div>

                {/* Floating badge 2 */}
                <div className="absolute -bottom-4 -left-4 glass border border-white/30 rounded-xl px-4 py-2 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-navy-600" />
                    <span className="text-navy-800 text-xs font-semibold">Top Rated in NCR</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-navy-400" />
          <span className="text-navy-400 text-xs font-mono tracking-widest">SCROLL</span>
        </div>
      </section>

      {/* ── MARQUEE / PARTNERS ───────────────────────────────── */}
      <section className="py-10 bg-navy-50 border-y border-navy-100 overflow-hidden">
        <p className="text-center text-navy-400 text-xs font-mono tracking-widest uppercase mb-6">
          Trusted by leading companies
        </p>
        <div className="overflow-hidden">
          <div className="marquee-track">
            {[...partners, ...partners].map((p, i) => (
              <div
                key={i}
                className="flex items-center gap-2 mx-8 px-6 py-2 bg-white rounded-full border border-navy-100 shadow-sm whitespace-nowrap"
              >
                <Building2 className="w-4 h-4 text-navy-400" />
                <span className="text-navy-600 font-medium text-sm">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: 1000, suffix: '+', label: 'Businesses Served' },
              { value: 5000, suffix: '+', label: 'Placements Made' },
              { value: 30, suffix: '%', label: 'Faster Time-to-Hire' },
              { value: 94, suffix: '%', label: 'Client Satisfaction' },
            ].map(({ value, suffix, label }) => (
              <div key={label} className="reveal text-center">
                <p className="font-display text-4xl md:text-5xl font-bold text-navy-700 mb-2">
                  <Counter end={value} suffix={suffix} />
                </p>
                <p className="text-navy-400 text-sm font-body">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT STRIP ──────────────────────────────────────── */}
      <section className="py-20 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <p className="text-navy-500 text-xs font-mono tracking-widest uppercase mb-4">Who We Are</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-6 leading-tight">
                Platform designed to simplify and enhance the hiring process.
              </h2>
              <p className="text-navy-500 leading-relaxed mb-6">
                With personalized solutions tailored to your business needs, Skill Wings HR Solution connects you with the best talent quickly and efficiently — helping you build stronger, more effective teams across NCR.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Tailored hiring solutions for every business size',
                  'Access to a vast network of pre-screened candidates',
                  'Reducing hiring time by 30% on average',
                  'Deep expertise across 20+ industries',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-navy-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-navy-600 font-semibold hover:gap-3 transition-all group"
              >
                Learn more about us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="reveal-right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Search, title: 'Tailored Solutions', desc: 'Hiring strategies designed around your unique requirements.' },
                  { icon: Clock, title: 'Faster Hiring', desc: 'Streamlined processes that cut your hiring timeline significantly.' },
                  { icon: Users, title: 'Top Talent Access', desc: 'Connect with qualified candidates across all industries.' },
                  { icon: Shield, title: 'Verified Candidates', desc: 'Rigorous background checks for every placement we make.' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="bg-white border border-navy-100 rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-navy-50 group-hover:bg-navy-600 flex items-center justify-center mb-3 transition-colors">
                      <Icon className="w-5 h-5 text-navy-600 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-body font-semibold text-navy-800 text-sm mb-1">{title}</h3>
                    <p className="text-navy-400 text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 reveal">
            <p className="text-navy-500 text-xs font-mono tracking-widest uppercase mb-4">Our Services</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-4 leading-tight">
              Platform that matches businesses with top-tier talent.
            </h2>
            <p className="text-navy-500 leading-relaxed">
              Our tailored approach integrates seamlessly with your existing systems, ensuring a smooth experience from start to finish.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="reveal group relative bg-navy-50 hover:bg-navy-700 border border-navy-100 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-navy-600 flex items-center justify-center mb-4 transition-colors shadow-sm">
                  <Icon className="w-6 h-6 text-navy-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-body font-bold text-navy-800 group-hover:text-white text-base mb-2 transition-colors">{title}</h3>
                <p className="text-navy-500 group-hover:text-navy-200 text-sm leading-relaxed transition-colors">{desc}</p>
                <div className="mt-4 flex items-center gap-1 text-navy-600 group-hover:text-sky-300 text-xs font-semibold transition-colors">
                  Learn more <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 reveal">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="py-20 bg-navy-950 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 reveal">
            <p className="text-navy-400 text-xs font-mono tracking-widest uppercase mb-4">How It Works</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Efficient process to connect businesses with the best talent.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ num, title, desc }, i) => (
              <div key={num} className="reveal relative" style={{ transitionDelay: `${i * 100}ms` }}>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-navy-700 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-navy-800 border border-navy-600 flex items-center justify-center mb-4">
                    <span className="font-mono text-navy-400 text-lg font-bold">{num}</span>
                  </div>
                  <h3 className="font-body font-bold text-white text-base mb-2">{title}</h3>
                  <p className="text-navy-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center reveal">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-navy-800 font-semibold rounded-full hover:bg-sky-50 transition-all hover:-translate-y-0.5 hover:shadow-xl group"
            >
              Get Started Today
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="py-20 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 reveal">
            <p className="text-navy-500 text-xs font-mono tracking-widest uppercase mb-4">Testimonials</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              You're in good company.
            </h2>
            <p className="text-navy-500">Hear what our clients have to say about working with Skill Wings.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map(({ name, title, text, rating, type }, i) => (
              <div
                key={name}
                className="reveal bg-white border border-navy-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-navy-400 bg-navy-50 px-3 py-1 rounded-full">{type}</span>
                </div>
                <p className="text-navy-600 text-sm leading-relaxed mb-5 italic">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-navy-100 flex items-center justify-center font-bold text-navy-600 text-sm">
                    {name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-navy-800 text-sm">{name}</p>
                    <p className="text-navy-400 text-xs">{title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section className="py-20 bg-navy-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-navy-600 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-navy-800 rounded-full blur-[100px] opacity-50" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center reveal">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            Take the first step toward building your dream team.
          </h2>
          <p className="text-navy-200 mb-8 max-w-xl mx-auto">
            Start working with Skill Wings HR Solution today and connect with top talent faster and more efficiently across NCR.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-navy-800 font-semibold rounded-full hover:bg-sky-50 transition-all hover:-translate-y-0.5 hover:shadow-xl group"
            >
              Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all"
            >
              Explore Services
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-6 text-navy-200 text-sm">
            <a href="tel:8287919256" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-4 h-4" /> 8287919256
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> RDC Rajnagar, Ghaziabad – 201001
            </span>
          </div>
        </div>
      </section>
    </main>
  )
}
