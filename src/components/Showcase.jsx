import './Showcase.css'
import { products, formatPrice } from '../data/products'
import { useUI } from '../context/UIContext'

const mini = products.slice(1, 7)

/* Brown presentation background with the big "Brightio" word,
   a lamp silhouette and two floating side cards. The website sits in the middle frame. */
function Showcase({ children }) {
  const { openProduct } = useUI()
  return (
    <div className="showcase" id="top">
      <div className="showcase__word" aria-hidden="true">Brightio</div>

      <svg className="showcase__lamp" viewBox="0 0 400 620" aria-hidden="true">
        <path d="M95 0 H305 L390 210 H10 Z" />
        <rect x="185" y="210" width="30" height="390" rx="4" />
        <rect x="300" y="210" width="26" height="110" rx="13" />
        <rect x="120" y="596" width="160" height="24" rx="12" />
      </svg>

      <aside className="side side--left">
        <div className="side__note">
          <p>Timeless design. Precise engineering.<br />Made to be worn, every day.</p>
          <a href="#shop">↳ Explore all</a>
        </div>
        <div className="side__grid">
          {mini.map((p) => (
            <button type="button" className="mini" key={p.id} onClick={() => openProduct(p)}>
              <div className="mini__img"><img src={p.img} alt={p.name} /></div>
              <div className="mini__info">
                <div><b>{p.name}</b><span>{formatPrice(p.price)}</span></div>
                <div className="mini__tag"><i>{p.tag}</i><span>↳</span></div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      <aside className="side side--right" aria-hidden="true">
        <img src="/images/column.png" alt="" />
        <div className="side__shade" />
        <p className="side__text">light that shape<br />the room</p>
        <span className="side__word">Room</span>
      </aside>

      <main className="frame">{children}</main>
    </div>
  )
}

export default Showcase
