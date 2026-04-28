import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  const isHome = pathname === '/'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-navy-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-navy-700 flex items-center justify-center shadow-lg group-hover:bg-navy-600 transition-colors">
              <span className="text-white font-display font-bold text-sm leading-none">SW</span>
            </div>
            <div className="hidden sm:block">
              <p className={`font-display font-bold text-sm leading-tight ${scrolled || !isHome ? 'text-navy-800' : 'text-white'}`}>
                Skill Wings
              </p>
              <p className={`font-body text-xs leading-tight ${scrolled || !isHome ? 'text-navy-500' : 'text-sky-light'}`}>
                HR Solution
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-body text-sm font-medium transition-colors relative group ${
                  scrolled || !isHome ? 'text-navy-700 hover:text-navy-600' : 'text-sky-light hover:text-white'
                } ${pathname === link.to ? (scrolled || !isHome ? 'text-navy-600' : 'text-white') : ''}`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-navy-500 transition-all duration-300 ${
                    pathname === link.to ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:8287919256"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                scrolled || !isHome ? 'text-navy-600 hover:text-navy-800' : 'text-sky-light hover:text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>8287919256</span>
            </a>
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-navy-600 hover:bg-navy-700 text-white text-sm font-semibold rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Free Consultation
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled || !isHome ? 'text-navy-700 hover:bg-navy-50' : 'text-white hover:bg-white/10'
            }`}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-white border-t border-navy-100`}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium py-2 border-b border-navy-50 ${
                pathname === link.to ? 'text-navy-600 font-semibold' : 'text-navy-700'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="mt-2 text-center px-5 py-2.5 bg-navy-600 text-white text-sm font-semibold rounded-full"
          >
            Free Consultation
          </Link>
        </div>
      </div>
    </header>
  )
}
