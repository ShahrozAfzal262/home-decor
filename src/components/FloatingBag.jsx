import { useEffect, useRef, useState } from 'react'
import { useUI } from '../context/UIContext'

export const BagIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z" />
    <path d="M9 10V6a3 3 0 0 1 6 0v4" />
  </svg>
)

function FloatingBag() {
  const { count, openBag, toast } = useUI()
  const [bump, setBump] = useState(false)
  const prev = useRef(count)

  useEffect(() => {
    if (count > prev.current) {
      setBump(true)
      const t = setTimeout(() => setBump(false), 400)
      prev.current = count
      return () => clearTimeout(t)
    }
    prev.current = count
  }, [count])

  return (
    <>
      <button type="button" className={`fab ${bump ? 'bump' : ''}`} onClick={openBag} aria-label={`Open bag, ${count} items`}>
        <BagIcon />
        {count > 0 && <span className="fab__count">{count}</span>}
      </button>
      <div className={`toast ${toast ? 'is-on' : ''}`} role="status">{toast}</div>
    </>
  )
}

export default FloatingBag
