import './Products.css'
import { products, formatPrice } from '../data/products'
import { useUI } from '../context/UIContext'

function Products() {
  const { openProduct } = useUI()
  return (
    <section className="products">
      <div className="products__head">
        <h2>
          <span className="script">N</span>ew Arrival
        </h2>
        <div className="products__note">
          <p>Timeless design. Precise engineering.<br />Made to be worn, every day.</p>
          <a href="#shop">↳ Explore all</a>
        </div>
      </div>

      <div className="products__grid">
        {products.map((p) => (
          <button type="button" className="card" key={p.id} onClick={() => openProduct(p)}>
            <div className="card__img">
              <img src={p.img} alt={p.name} loading="lazy" />
            </div>
            <div className="card__info">
              <div>
                <h3>{p.name}</h3>
                <span className="card__price">{formatPrice(p.price)}</span>
              </div>
              <div className="card__right">
                <span className="card__tag">{p.tag}</span>
                <span className="card__arrow">↳</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

export default Products
