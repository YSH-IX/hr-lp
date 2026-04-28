import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Instagram, Linkedin, Youtube, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white relative overflow-hidden">
      {/* decorative top border */}
      <div className="h-1 w-full bg-gradient-to-r from-navy-600 via-sky-400 to-navy-600" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-navy-600 flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">SW</span>
              </div>
              <div>
                <p className="font-display font-bold text-sm leading-tight text-white">Skill Wings</p>
                <p className="font-body text-xs text-navy-300">HR Solution</p>
              </div>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-5">
              Your trusted HR and recruitment partner in Ghaziabad. Connecting businesses with top talent efficiently.
            </p>
            <div className="flex gap-3">
              {[Instagram, Linkedin, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-navy-800 hover:bg-navy-600 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4 text-navy-300 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="font-body font-semibold text-white mb-5 text-sm uppercase tracking-widest">Navigate</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-navy-300 hover:text-white text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-body font-semibold text-white mb-5 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-3">
              {[
                'Permanent Staffing',
                'Contract Staffing',
                'Executive Search',
                'HR Consulting',
                'Payroll Management',
                'Background Verification',
              ].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-navy-300 hover:text-white text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-white mb-5 text-sm uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-navy-400 shrink-0 mt-0.5" />
                <span className="text-navy-300 text-sm leading-relaxed">
                  Office No-12, Sumedha Buildings (RDC),<br />
                  RDC Rajnagar, Ghaziabad – 201001
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-navy-400 shrink-0" />
                <div>
                  <a href="tel:8287919256" className="text-navy-300 hover:text-white text-sm transition-colors block">
                    M: 8287919256
                  </a>
                  <a href="tel:01204777426" className="text-navy-300 hover:text-white text-sm transition-colors block">
                    PH: 0120-4777426
                  </a>
                </div>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-navy-400 shrink-0" />
                <a href="mailto:info@skillwingshr.com" className="text-navy-300 hover:text-white text-sm transition-colors">
                  info@skillwingshr.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-navy-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-navy-400 text-xs">
            © {new Date().getFullYear()} Skill Wings HR Solution. All rights reserved.
          </p>
          <p className="text-navy-500 text-xs">
            Sumedha Buildings (RDC), Ghaziabad
          </p>
        </div>
      </div>
    </footer>
  )
}
