import React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Phone, FileText, ShieldCheck, Clock, Award } from 'lucide-react'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-voltage" />
      <div className="hero-hazard" />

      <div className="container">
        <div className="hero-content">
          <motion.div
            className="hero-status"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="hero-status-dot" />
            <AlertTriangle size={14} />
            24/7 Emergency Service Active
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <span className="highlight">Precision</span><br />
            Diagnostics.<br />
            <span className="highlight">24/7</span> Reliability.
          </motion.h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            High-precision electrical diagnostics and expert-grade repair for residential 
            and commercial properties in Phoenix. When the power goes out, we show up.
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <a href="tel:+16025551234" className="btn-primary">
              <Phone size={16} />
              Emergency Service
            </a>
            <a href="#contact" className="btn-secondary">
              <FileText size={16} />
              Request Quote
            </a>
          </motion.div>

          <motion.div
            className="hero-credentials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="hero-credential">
              <ShieldCheck size={18} />
              Licensed & Insured
            </div>
            <div className="hero-credential">
              <Clock size={18} />
              60-Min Response
            </div>
            <div className="hero-credential">
              <Award size={18} />
              Master Electricians
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
