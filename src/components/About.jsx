import './About.css'

const facts = [
  { value: '25,000+', label: 'Homes illuminated' },
  { value: 'Up to 80%', label: 'Lower energy use' },
  { value: '50,000 Hrs', label: 'Product warranty' },
]

function About({ id }) {
  return (
    <section className="about" id={id}>
      <div className="about__image">
        <img src="/images/linen.png" alt="Linen Glow table lamp glowing warmly" />
      </div>

      <div className="about__content">
        <h2 className="about__title">
          <span className="script">B</span>eautiful Light.
          <br />
          Built to Last.
        </h2>

        <div className="about__bottom">
          <div className="about__facts">
            {facts.map((f) => (
              <div key={f.label}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
          <p>
            From focused mornings to relaxed evenings, Brightio delivers warm, flicker-free
            illumination with intuitive dimming and energy-efficient performance.
          </p>
          <a href="#shop" className="btn-dark">Explore Brightio</a>
        </div>
      </div>
    </section>
  )
}

export default About
