import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Target, Eye, Heart, Users, Award, Building2 } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const team = [
  { name: 'Rajesh Kumar', role: 'Founder & CEO', initial: 'R', color: '#1e3a8a' },
  { name: 'Sunita Sharma', role: 'Head of Recruitment', initial: 'S', color: '#2563eb' },
  { name: 'Amit Singh', role: 'Senior HR Consultant', initial: 'A', color: '#3b82f6' },
  { name: 'Priya Gupta', role: 'Talent Acquisition Lead', initial: 'P', color: '#60a5fa' },
]

const values = [
  { icon: Target, title: 'Mission', text: 'To connect the right talent with the right opportunities, empowering businesses across NCR to grow efficiently and sustainably.' },
  { icon: Eye, title: 'Vision', text: 'To be the most trusted HR and recruitment partner in North India, known for quality, speed, and integrity in every placement.' },
  { icon: Heart, title: 'Values', text: 'We operate with honesty, empathy, and a deep commitment to building long-term relationships with both clients and candidates.' },
]

export default function About() {
  useReveal()
  return (
    <main className="pt-18">
      {/* Hero */}
      <section className="bg-gradient-hero pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-navy-400 text-xs font-mono tracking-widest uppercase mb-4 animate-fade-in">About Us</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight animate-fade-up">
            Your trusted HR partner in <span className="italic text-sky-300">Ghaziabad & NCR</span>
          </h1>
          <p className="text-navy-200 text-lg leading-relaxed max-w-2xl mx-auto animate-fade-up animate-delay-200">
            Skill Wings HR Solution, operating from Sumedha Buildings (RDC), Rajnagar, has been connecting businesses with exceptional talent for years — with deep local knowledge and national reach.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <p className="text-navy-500 text-xs font-mono tracking-widest uppercase mb-4">Our Story</p>
              <h2 className="font-display text-3xl font-bold text-navy-900 mb-5 leading-tight">
                Born from a passion to make hiring better for everyone.
              </h2>
              <p className="text-navy-500 leading-relaxed mb-4">
                Skill Wings HR Solution was founded with a simple belief: the right talent can transform a business. We started in Ghaziabad with a small team and a big vision — to become the most reliable recruitment partner in NCR.
              </p>
              <p className="text-navy-500 leading-relaxed mb-6">
                Today, we serve over 250 partner companies across industries, having successfully placed thousands of professionals in roles where they thrive. Our team of experienced HR consultants brings deep industry knowledge and a personalized touch to every engagement.
              </p>
              <ul className="space-y-3">
                {['Deep expertise across 20+ industries', 'Personalized approach for every client', 'Strong candidate network in NCR and beyond', 'Transparent and honest communication always'].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-navy-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal-right grid grid-cols-2 gap-4">
              {[
                { n: '250+', label: 'Partner Companies', icon: Building2 },
                { n: '5K+', label: 'Successful Placements', icon: Users },
                { n: '20+', label: 'Industries Served', icon: Target },
                { n: '94%', label: 'Client Retention Rate', icon: Award },
              ].map(({ n, label, icon: Icon }) => (
                <div key={label} className="bg-navy-50 border border-navy-100 rounded-2xl p-5 text-center">
                  <Icon className="w-6 h-6 text-navy-500 mx-auto mb-2" />
                  <p className="font-display text-3xl font-bold text-navy-700 mb-1">{n}</p>
                  <p className="text-navy-400 text-xs">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-20 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <h2 className="font-display text-3xl font-bold text-navy-900 mb-3">What drives us every day</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="reveal bg-white border border-navy-100 rounded-2xl p-7 hover:shadow-lg transition-all" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 bg-navy-600 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-body font-bold text-navy-800 text-lg mb-3">{title}</h3>
                <p className="text-navy-500 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <p className="text-navy-500 text-xs font-mono tracking-widest uppercase mb-4">Our Team</p>
            <h2 className="font-display text-3xl font-bold text-navy-900">The people behind your success</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, initial, color }, i) => (
              <div key={name} className="reveal text-center group" style={{ transitionDelay: `${i * 100}ms` }}>
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-display font-bold text-2xl mx-auto mb-4 group-hover:scale-105 transition-transform"
                  style={{ backgroundColor: color }}
                >
                  {initial}
                </div>
                <h3 className="font-body font-bold text-navy-800">{name}</h3>
                <p className="text-navy-400 text-sm mt-1">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-700">
        <div className="max-w-2xl mx-auto px-6 text-center reveal">
          <h2 className="font-display text-3xl font-bold text-white mb-4">Ready to work with us?</h2>
          <p className="text-navy-200 mb-8">Let's find you the right talent — reach out for a free consultation today.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-navy-800 font-semibold rounded-full hover:bg-sky-50 transition-all hover:-translate-y-0.5 group">
            Get In Touch <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  )
}
