import React, { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    text: "Super Electric diagnosed a fault in our commercial HVAC wiring that two other companies couldn't find. Their thermal imaging equipment and technical expertise saved us thousands in potential damage. Absolute precision work.",
    name: 'Marcus Chen',
    role: 'Facility Manager, Desert Ridge Plaza',
    initials: 'MC',
  },
  {
    text: "Called at 2 AM during a power outage affecting my restaurant. Super Electric had a crew on-site within 45 minutes and had us back up and running before the morning rush. Their 24/7 response is the real deal.",
    name: 'Diana Reyes',
    role: 'Owner, Sonoran Bistro',
    initials: 'DR',
  },
  {
    text: "We hired Super Electric for a complete rewire of our 1960s home. The team was incredibly thorough — they documented everything, explained every upgrade, and left the place spotless. Our home has never felt safer.",
    name: 'Tom & Linda Bradshaw',
    role: 'Homeowners, Scottsdale',
    initials: 'TB',
  },
  {
    text: "As a property manager overseeing 12 commercial units, I need an electrician I can trust on call. Super Electric has been our go-to for three years. Their diagnostic accuracy and response time are unmatched in the Valley.",
    name: 'James Okafor',
    role: 'Property Manager, Camelback Properties',
    initials: 'JO',
  },
]

function Testimonials() {
  const [current, setCurrent] = useState(0)
  const total = testimonials.length

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total)
  }, [total])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total)
  }, [total])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-label">Trusted By Phoenix</div>
          <h2 className="section-title">Client Testimonials</h2>
        </motion.div>

        <div className="testimonials-track-wrapper">
          <div
            className="testimonials-track"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {testimonials.map((t, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-card-inner">
                  <div className="testimonial-quote-mark">"</div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{t.initials}</div>
                    <div>
                      <div className="testimonial-author-name">{t.name}</div>
                      <div className="testimonial-author-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-controls">
          <div className="testimonials-dots">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                className={`testimonials-dot${idx === current ? ' active' : ''}`}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
          <div className="testimonials-arrows">
            <button className="testimonials-arrow" onClick={prev} aria-label="Previous">
              <ChevronLeft size={20} />
            </button>
            <button className="testimonials-arrow" onClick={next} aria-label="Next">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
