import { useEffect, useState } from 'react'
import { useUI } from '../context/UIContext'
import { formatPrice } from '../data/products'
import './BagDrawer.css'

function BagDrawer() {
  const { bagOpen, closeBag, items, count, subtotal, updateQty, removeFromCart, clearCart, openProduct } = useUI()
  const [step, setStep] = useState('bag') // bag | checkout | done
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '' })
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)

  useEffect(() => {
    if (!bagOpen) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  })

  const shipping = subtotal > 0 && subtotal < 2000 ? 25 : 0
  const total = subtotal + shipping

  const close = () => { closeBag(); if (step === 'done') setStep('bag') }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const placeOrder = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email.'
    if (form.address.trim().length < 5) errs.address = 'Please enter your address.'
    if (form.city.trim().length < 2) errs.city = 'Please enter your city.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    setOrder({ no: 'BR' + Date.now().toString().slice(-6), total, count, name: form.name.split(' ')[0], email: form.email })
    clearCart()
    setStep('done')
  }

  return (
    <div className={`bag ${bagOpen ? 'is-open' : ''}`} aria-hidden={!bagOpen}>
      <div className="bag__overlay" onClick={close} />
      <aside className="bag__panel" role="dialog" aria-modal="true" aria-label="Shopping bag">
        <header className="bag__head">
          <h3>{step === 'checkout' ? 'Checkout' : step === 'done' ? 'Order placed' : `Your bag (${count})`}</h3>
          <button type="button" className="bag__x" onClick={close} aria-label="Close bag">×</button>
        </header>

        {step === 'bag' && (
          items.length === 0 ? (
            <div className="bag__empty">
              <div className="bag__empty-icon">👜</div>
              <p>Your bag is empty.</p>
              <a href="#shop" className="btn btn--dark" onClick={close}>Shop lamps</a>
            </div>
          ) : (
            <>
              <ul className="bag__list">
                {items.map((i) => (
                  <li key={i.id} className="bag__item">
                    <button type="button" className="bag__thumb" onClick={() => openProduct(i)}><img src={i.img} alt={i.name} /></button>
                    <div className="bag__info">
                      <div className="bag__row">
                        <b>{i.name}</b>
                        <span>{formatPrice(i.price * i.qty)}</span>
                      </div>
                      <small>{i.tag} · {formatPrice(i.price)} each</small>
                      <div className="bag__row">
                        <div className="qty qty--sm">
                          <button type="button" onClick={() => updateQty(i.id, i.qty - 1)} aria-label="Less">−</button>
                          <span>{i.qty}</span>
                          <button type="button" onClick={() => updateQty(i.id, i.qty + 1)} aria-label="More">+</button>
                        </div>
                        <button type="button" className="bag__remove" onClick={() => removeFromCart(i.id)}>Remove</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <footer className="bag__foot">
                <div className="bag__sum"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="bag__sum"><span>Shipping</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
                <div className="bag__sum bag__sum--total"><span>Total</span><span>{formatPrice(total)}</span></div>
                {shipping > 0 && <small className="bag__hint">Free shipping on orders over $2000.00</small>}
                <button type="button" className="btn btn--dark bag__go" onClick={() => setStep('checkout')}>Checkout</button>
              </footer>
            </>
          )
        )}

        {step === 'checkout' && (
          <form className="bag__form" onSubmit={placeOrder} noValidate>
            <label>Full name<input value={form.name} onChange={set('name')} />{errors.name && <span className="error">{errors.name}</span>}</label>
            <label>Email<input type="email" value={form.email} onChange={set('email')} />{errors.email && <span className="error">{errors.email}</span>}</label>
            <label>Phone (optional)<input type="tel" value={form.phone} onChange={set('phone')} /></label>
            <label>Address<input value={form.address} onChange={set('address')} />{errors.address && <span className="error">{errors.address}</span>}</label>
            <label>City<input value={form.city} onChange={set('city')} />{errors.city && <span className="error">{errors.city}</span>}</label>
            <p className="bag__note">Payment: cash on delivery</p>
            <div className="bag__sum bag__sum--total"><span>Total ({count} items)</span><span>{formatPrice(total)}</span></div>
            <button type="submit" className="btn btn--dark bag__go">Place order</button>
            <button type="button" className="bag__back" onClick={() => setStep('bag')}>← Back to bag</button>
          </form>
        )}

        {step === 'done' && order && (
          <div className="bag__empty">
            <div className="bag__empty-icon">✓</div>
            <h4>Thank you, {order.name}!</h4>
            <p>Order <b>#{order.no}</b> for {formatPrice(order.total)} is confirmed. We’ll email {order.email} when it ships.</p>
            <button type="button" className="btn btn--dark" onClick={close}>Continue shopping</button>
          </div>
        )}
      </aside>
    </div>
  )
}

export default BagDrawer
