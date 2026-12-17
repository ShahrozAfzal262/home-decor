import { useRef } from 'react'
import './ArrivalSlider.css'
import { products, formatPrice } from '../data/products'
import { useUI } from '../context/UIContext'

function ArrivalSlider() {
  const { openProduct } = useUI()
  const track = useRef(null)

  const slide = (dir) => {
    const el = track.current
    const card = el.querySelector('.scard')
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' })
  }

  return (
    <section className="slider" id="shop">
      <div className="slider__word" aria-hidden="true">Brightio</div>

      <div className="slider__head">
        <h2><span className="script">N</span>ew Arrival</h2>
        <div className="slider__note">
          <p>Timeless design. Precise engineering.<br />Made to be worn, every day.</p>
          <div className="slider__controls">
            <button type="button" onClick={() => slide(-1)} aria-label="Previous">←</button>
            <button type="button" onClick={() => slide(1)} aria-label="Next">→</button>
          </div>
        </div>
      </div>

      <div className="slider__track" ref={track}>
        {products.map((p) => (
          <button type="button" className="scard" key={p.id} onClick={() => openProduct(p)}>
            <div className="scard__img"><img src={p.img} alt={p.name} loading="lazy" /></div>
            <div className="scard__info">
              <div>
                <h3>{p.name}</h3>
                <span>{formatPrice(p.price)}</span>
              </div>
              <div className="scard__right">
                <i>{p.tag}</i>
                <span>↳</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

export default ArrivalSlider
