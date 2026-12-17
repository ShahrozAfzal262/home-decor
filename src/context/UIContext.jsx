import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { products } from '../data/products'

const UIContext = createContext(null)

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('brightio-bag') || '[]')
    return saved.filter((i) => products.some((p) => p.id === i.id) && i.qty > 0)
  } catch {
    return []
  }
}

// Shared state: product window, pre-order form, shopping bag and the little "added" message.
export function UIProvider({ children }) {
  const [product, setProduct] = useState(null)
  const [preorder, setPreorder] = useState(null)
  const [cart, setCart] = useState(loadCart)
  const [bagOpen, setBagOpen] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef()

  useEffect(() => {
    localStorage.setItem('brightio-bag', JSON.stringify(cart))
  }, [cart])

  const showToast = (msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2200)
  }

  const addToCart = (p, qty = 1) => {
    setCart((c) => {
      const found = c.find((i) => i.id === p.id)
      if (found) return c.map((i) => (i.id === p.id ? { ...i, qty: Math.min(10, i.qty + qty) } : i))
      return [...c, { id: p.id, qty }]
    })
    showToast(`${p.name} added to your bag`)
  }
  const updateQty = (id, qty) =>
    setCart((c) => (qty < 1 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty: Math.min(10, qty) } : i))))
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id))
  const clearCart = () => setCart([])

  const items = cart.map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty }))
  const count = cart.reduce((n, i) => n + i.qty, 0)
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)

  const value = {
    product,
    openProduct: (p) => setProduct(p),
    closeProduct: () => setProduct(null),
    preorder,
    openPreorder: (productId = '') => { setProduct(null); setBagOpen(false); setPreorder({ productId }) },
    closePreorder: () => setPreorder(null),
    items, count, subtotal, addToCart, updateQty, removeFromCart, clearCart,
    bagOpen,
    openBag: () => { setProduct(null); setBagOpen(true) },
    closeBag: () => setBagOpen(false),
    toast,
  }
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export const useUI = () => useContext(UIContext)
