import React from 'react'
import { Zap, ShieldCheck, MapPin, Phone, Mail } from 'lucide-react'

const PHONE_DISPLAY = '(602) 555-1234'
const PHONE_HREF = 'tel:+16025551234'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="navbar-logo" style={{ marginBottom: 0 }}>
              <div className="navbar-logo-icon">
                <Zap size={20} strokeWidth={2.5} />
              </div>
              <div className="navbar-logo-text">
                Super Electric
                <span>Phoenix, AZ</span>
              </div>
            </a>
            <p>
              High-precision electrical diagnostics and 24/7 emergency services.
              Serving Phoenix and the greater Valley since 2011.
            </p>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Fault Diagnostics</a></li>
              <li><a href="#services">Commercial Engineering</a></li>
              <li><a href="#services">Residential Wiring</a></li>
              <li><a href="#services">Panel Upgrades</a></li>
              <li><a href="#services">Emergency Repair</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#999' }}>
                <MapPin size={14} style={{ color: '#FFD700', flexShrink: 0 }} />
                4640 E McDowell Rd<br />Phoenix, AZ 85008
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={14} style={{ color: '#FFD700', flexShrink: 0 }} />
                <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={14} style={{ color: '#FFD700', flexShrink: 0 }} />
                <a href="mailto:info@superelectric.com">info@superelectric.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Super Electric. All rights reserved.</p>
          <div className="footer-license">
            <ShieldCheck size={14} />
            AZ ROC Licensed #123456 &mdash; Bonded &amp; Insured
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
