import './Showcase2.css'
import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import Products from './Products'
import RoomFeature from './RoomFeature'

/* Second presentation: big frame on the left, a scrolled-down page on the right */
function Showcase2() {
  return (
    <section className="show2" aria-label="Brightio page preview">
      <span className="show2__blur show2__blur--a" />
      <span className="show2__blur show2__blur--b" />
      <span className="show2__blur show2__blur--c" />

      <div className="show2__left">
        <Navbar />
        <Hero />
        <About />
        <Products />
      </div>

      <div className="show2__right">
        <div className="show2__scroll">
          <About />
          <Products />
          <RoomFeature />
        </div>
      </div>
    </section>
  )
}

export default Showcase2
