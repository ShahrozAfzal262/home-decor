import { useState } from 'react'
import Modal from './Modal'
import { useUI } from '../context/UIContext'
import { formatPrice } from '../data/products'

function ProductModal() {
  const { product: p, closeProduct, addToCart, openBag, openPreorder } = useUI()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  if (!p) return null

  const close = () => { setQty(1); setAdded(false); closeProduct() }
  const add = () => { addToCart(p, qty); setAdded(true) }

  return (
    <Modal onClose={close} label={p.name}>
      <div className="pm">
        <div className="pm__img"><img src={p.img} alt={p.name} /></div>
        <div className="pm__body">
          <span className="pm__tag">{p.tag}</span>
          <h3>{p.name}</h3>
          <span className="pm__price">{formatPrice(p.price)}</span>
          <p>{p.desc}</p>
          <ul className="pm__list">
            <li>Warm 2700K, flicker-free light</li>
            <li>Smooth dimming</li>
            <li>Free delivery and 2-year warranty</li>
          </ul>

          <div className="qty" aria-label="Quantity">
            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button>
            <span>{qty}</span>
            <button type="button" onClick={() => setQty(Math.min(10, qty + 1))} aria-label="More">+</button>
          </div>

          <div className="pm__actions">
            {added ? (
              <>
                <button type="button" className="btn btn--dark" onClick={() => { setQty(1); setAdded(false); openBag() }}>View bag</button>
                <button type="button" className="btn btn--line" onClick={close}>Keep shopping</button>
              </>
            ) : (
              <>
                <button type="button" className="btn btn--dark" onClick={add}>Add to bag · {formatPrice(p.price * qty)}</button>
                <button type="button" className="btn btn--line" onClick={() => { setQty(1); openPreorder(p.id) }}>Pre-order</button>
              </>
            )}
          </div>
          {added && <span className="pm__added">✓ Added to your bag</span>}
        </div>
      </div>
    </Modal>
  )
}

export default ProductModal
