import { useEffect, useState } from 'react'
import { useUI } from '../context/UIContext'
import './Navbar.css'
import { BagIcon } from './FloatingBag'

export const navLinks = [
  { label: 'Shop', href: '#shop' },
  { label: 'Model', href: '#model' },
  { label: 'Features', href: '#features' },
  { label: 'Company', href: '#company' },
  { label: 'Help Centre', href: '#help' },
]

function Navbar({ fixed = false }) {
  const { openPreorder, openBag, count } = useUI()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (!fixed) return
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [fixed])

  return (
    <header className={`navbar ${fixed ? 'navbar--fixed' : ''} ${scrolled || open ? 'is-scrolled' : ''}`}>
      <a href="#top" className="navbar__logo">
        <svg width="22" height="20" viewBox="0 0 22 20" fill="currentColor" aria-hidden="true">
          <path d="M11 1C5.5 1 1.5 5 1 10h20C20.5 5 16.5 1 11 1Z" />
          <rect x="9.5" y="10" width="3" height="7" />
          <rect x="5" y="17" width="12" height="2" rx="1" />
        </svg>
        Brightio
      </a>

      <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
        {navLinks.map((l) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </nav>

      <div className="navbar__right">
        <button type="button" className="navbar__bag" onClick={openBag} aria-label={`Bag, ${count} items`}>
          <BagIcon size={18} />
          {count > 0 && <b>{count}</b>}
        </button>
        <button type="button" className="navbar__cta" onClick={() => openPreorder()}>
          Pre Order Now
          <span className="navbar__cta-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
        <button type="button" className="navbar__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  )
}

export default Navbar
