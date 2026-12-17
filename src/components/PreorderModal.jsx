import { useState } from 'react'
import Modal from './Modal'
import { useUI } from '../context/UIContext'
import { products, formatPrice } from '../data/products'

function PreorderModal() {
  const { preorder, closePreorder } = useUI()
  const [form, setForm] = useState(null)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  if (!preorder) return null

  // start a fresh form each time the window opens
  const data = form ?? { name: '', email: '', phone: '', productId: preorder.productId || products[0].id, qty: 1 }
  const selected = products.find((p) => p.id === data.productId) ?? products[0]

  const update = (key) => (e) => setForm({ ...data, [key]: e.target.value })

  const close = () => { setForm(null); setErrors({}); setDone(false); closePreorder() }

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (data.name.trim().length < 2) errs.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(data.email)) errs.email = 'Please enter a valid email.'
    if (Number(data.qty) < 1) errs.qty = 'At least 1.'
    setErrors(errs)
    if (Object.keys(errs).length === 0) setDone(true)
  }

  return (
    <Modal onClose={close} label="Pre-order">
      <div className="po">
        {done ? (
          <div className="po__done">
            <div className="tick">✓</div>
            <h3>Thank you, {data.name.split(' ')[0]}!</h3>
            <p style={{ margin: '10px 0 24px', color: '#4a403a' }}>
              Your pre-order for {data.qty} × {selected.name} is received. We’ll email {data.email} when it ships.
            </p>
            <button type="button" className="btn btn--dark" onClick={close}>Done</button>
          </div>
        ) : (
          <>
            <h3>Pre-order your lamp</h3>
            <p>Reserve now, pay on delivery. Ships in 3–4 weeks.</p>
            <form onSubmit={submit} noValidate>
              <label>
                Full name
                <input value={data.name} onChange={update('name')} placeholder="Your name" />
                {errors.name && <span className="error">{errors.name}</span>}
              </label>
              <label>
                Email
                <input type="email" value={data.email} onChange={update('email')} placeholder="you@example.com" />
                {errors.email && <span className="error">{errors.email}</span>}
              </label>
              <label>
                Phone (optional)
                <input type="tel" value={data.phone} onChange={update('phone')} placeholder="+92 300 0000000" />
              </label>
              <label>
                Quantity
                <input type="number" min="1" max="10" value={data.qty} onChange={update('qty')} />
                {errors.qty && <span className="error">{errors.qty}</span>}
              </label>
              <label className="full">
                Lamp
                <select value={data.productId} onChange={update('productId')}>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} — {formatPrice(p.price)}</option>
                  ))}
                </select>
              </label>
              <div className="po__total">
                <span>Total: <b>{formatPrice(selected.price * Math.max(1, Number(data.qty) || 1))}</b></span>
                <button type="submit" className="btn btn--dark">Confirm pre-order</button>
              </div>
            </form>
          </>
        )}
      </div>
    </Modal>
  )
}

export default PreorderModal
