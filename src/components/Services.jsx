import React from 'react'
import { motion } from 'framer-motion'
import { Zap, Factory, Home, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Zap,
    number: '01',
    title: 'Fault Diagnostics & Repair',
    description:
      'Advanced thermal imaging and circuit analysis to pinpoint electrical faults with surgical precision. We diagnose what others miss — and fix it right the first time.',
  },
  {
    icon: Factory,
    number: '02',
    title: 'Commercial Engineering',
    description:
      'Full-scale electrical engineering for commercial facilities. From high-voltage distribution to energy management systems, we build infrastructure that performs.',
  },
  {
    icon: Home,
    number: '03',
    title: 'Residential Wiring & Maintenance',
    description:
      'Complete residential electrical services — panel upgrades, rewiring, smart home integration, and preventive maintenance to keep your home safe and powered.',
  },
]

function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-label">What We Do</div>
          <h2 className="section-title">Core Services</h2>
        </motion.div>

        <div className="services-grid">
          {services.map((service, idx) => (
            <motion.div
              key={service.number}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div className="service-card-number">{service.number}</div>
              <div className="service-card-icon">
                <service.icon size={24} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-card-link">
                Learn More <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
