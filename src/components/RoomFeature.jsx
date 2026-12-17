import './RoomFeature.css'
import { products } from '../data/products'
import { useUI } from '../context/UIContext'

function RoomFeature() {
  const { openProduct } = useUI()
  const lamp = products.find((p) => p.id === 'aura')
  return (
    <section className="roomf">
      <img className="roomf__img" src="/images/column.png" alt="Warm column lamp glowing beside a bed" />
      <div className="roomf__shade" />
      <h2 className="roomf__title">light that shape<br />the room</h2>
      <div className="roomf__side">
        <p>A softly diffused floor lamp designed to bring warmth, depth, and a calm architectural presence to modern interiors.</p>
        <button type="button" className="roomf__btn" onClick={() => openProduct(lamp)}>Explore the Floor Lamp</button>
      </div>
      <span className="roomf__word"><span className="roomf__r">R</span>oom</span>
    </section>
  )
}

export default RoomFeature
