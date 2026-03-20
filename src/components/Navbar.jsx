import React, { useState, useEffect } from 'react'
import { Zap, Phone, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="navbar" style={scrolled ? { boxShadow: '0 4px 24px rgba(0,0,0,0.4)' } : {}}>
      <div className="navbar-inner">
        <a href="#" className="navbar-logo">
          <div className="navbar-logo-icon">
            <Zap size={20} strokeWidth={2.5} />
          </div>
          <div className="navbar-logo-text">
            Super Electric
            <span>Phoenix, AZ</span>
          </div>
        </a>

        <ul className="navbar-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#testimonials">Reviews</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button className="navbar-emergency">
          <Phone size={14} />
          Emergency Line
        </button>

        <button
          className="navbar-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              position: 'absolute',
              top: 72,
              left: 0,
              right: 0,
              background: 'rgba(26,26,26,0.98)',
              borderBottom: '1px solid #3D3D3D',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '24px' }}>
              {['Services', 'Reviews', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'block',
                    padding: '12px 0',
                    color: '#E5E5E5',
                    textDecoration: 'none',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    borderBottom: '1px solid #3D3D3D',
                  }}
                >
                  {item}
                </a>
              ))}
              <button className="navbar-emergency" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
                <Phone size={14} />
                Emergency Line
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
