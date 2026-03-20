import React from 'react'
import { motion } from 'framer-motion'
import { Phone, FileText, PhoneCall } from 'lucide-react'

function CTABanner() {
  return (
    <section className="cta-banner" id="contact">
      <div className="cta-banner-bg" />
      <div className="container">
        <motion.div
          className="cta-banner-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2>
            Power Problems?<br />
            <span className="highlight">We're On It.</span>
          </h2>
          <p>
            Whether it's a midnight outage or a full commercial build-out, 
            Super Electric delivers precision diagnostics and expert repair — fast.
          </p>
          <div className="cta-banner-buttons">
            <a href="tel:+16025551234" className="btn-primary">
              <Phone size={16} />
              Emergency Service
            </a>
            <a href="#contact" className="btn-secondary">
              <FileText size={16} />
              Request Quote
            </a>
          </div>
          <div className="cta-banner-phone">
            <PhoneCall size={16} />
            Or call directly: <a href="tel:+16025551234">(602) 555-1234</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTABanner
