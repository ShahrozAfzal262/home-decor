import { useState } from 'react'
import './Footer.css'
import { useUI } from '../context/UIContext'

const faqs = [
  { q: 'When will my pre-order ship?', a: 'Pre-orders ship within 3–4 weeks. You will get an email with tracking as soon as it leaves our studio.' },
  { q: 'Which bulb does Brightio use?', a: 'Every lamp comes with a warm 2700K LED rated for 50,000 hours, dimmable and flicker-free.' },
  { q: 'Can I return a lamp?', a: 'Yes. You have 30 days to return any lamp in its original box for a full refund.' },
  { q: 'Is there a warranty?', a: 'All lamps have a 2-year warranty covering the frame, wiring and LED.' },
]

function Footer() {
  const { openPreorder } = useUI()
  const [open, setOpen] = useState(0)
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  return (
    <footer className="footer">
      <div className="footer__help" id="help">
        <h2><span className="script">H</span>elp Centre</h2>
        <div className="faq">
          {faqs.map((f, i) => (
            <div className={`faq__item ${open === i ? 'is-open' : ''}`} key={f.q}>
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {f.q}<span>{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <p>{f.a}</p>}
            </div>
          ))}
        </div>
      </div>

      <div className="footer__main" id="company">
        <div className="footer__brand">
          <h3>Brightio</h3>
          <p>Lamps made to change how a room feels. Designed in our studio, built to last for years.</p>
          <button type="button" className="footer__cta" onClick={() => openPreorder()}>Pre Order Now →</button>
        </div>
        <div className="footer__col">
          <h4>Company</h4>
          <a href="#model">About us</a>
          <a href="#features">Our story</a>
          <a href="#shop">Collections</a>
        </div>
        <div className="footer__col">
          <h4>Support</h4>
          <a href="#help">FAQ</a>
          <a href="mailto:hello@example.com">Contact us</a>
          <a href="#help">Shipping & returns</a>
        </div>
        <div className="footer__col footer__news">
          <h4>Newsletter</h4>
          {joined ? (
            <p>Thanks! You’re on the list.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (/^\S+@\S+\.\S+$/.test(email)) setJoined(true) }}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" />
              <button type="submit">Join</button>
            </form>
          )}
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Brightio. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default Footer
