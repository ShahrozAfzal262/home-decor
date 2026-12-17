// All products in one place. Change names, prices, photos or descriptions here.
export const products = [
  { id: 'aura', name: 'Aura Floor Light', tag: 'Luxe Collection', price: 1285, img: '/images/linea-floor.png',
    desc: 'A slim floor light with a soft upward glow. Fits beside a sofa or reading chair without taking up space.' },
  { id: 'solis', name: 'Solis Table Lamp', tag: 'Signature Item', price: 2548, img: '/images/table.png',
    desc: 'Glass column body with a brushed brass base and a linen drum shade. Warm, even light for living rooms.' },
  { id: 'halo', name: 'Halo Accent Lamp', tag: 'Luxe Collection', price: 1821, img: '/images/veris.png',
    desc: 'A tall fabric shade on a ribbed black base. Gentle accent light for shelves, consoles and side tables.' },
  { id: 'linen', name: 'Linen Glow', tag: 'Ambient Collection', price: 3221, img: '/images/linen.png',
    desc: 'Hand-turned wooden base with a cone linen shade that spreads a calm, golden light across the room.' },
  { id: 'column', name: 'Column Light', tag: 'Luxe Collection', price: 2485, img: '/images/column.png',
    desc: 'A bedside lamp with a tall diffused shade and touch dimming. Perfect for slow evenings and late reading.' },
  { id: 'luma', name: 'Luma Portable', tag: 'Signature Item', price: 1485, img: '/images/luma.png',
    desc: 'Cordless and rechargeable. Carry soft light from the dining table to the balcony, up to 12 hours a charge.' },
  { id: 'linea', name: 'Linea Floor Light', tag: 'Luxe Collection', price: 1821, img: '/images/linea-floor.png',
    desc: 'Minimal torchiere floor light that washes the ceiling with light for a bright, open feeling.' },
  { id: 'halo-floor', name: 'Halo Floor Light', tag: 'Ambient Collection', price: 1685, img: '/images/floor-light.png',
    desc: 'Classic floor light with a frosted bowl shade. Easy, everyday light for any corner.' },
]

export const formatPrice = (n) => `$${n.toFixed(2)}`
