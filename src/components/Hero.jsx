import './Hero.css'

const stats = [
  {
    value: '25000+',
    label: 'Homes Illuminated',
    icon: <path d="M3 21V9l6-4v16M9 21h12V11l-6-3M13 13h4M13 17h4" />,
  },
  {
    value: '50,000 HRS',
    label: 'Long-Lasting Light',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  },
  {
    value: 'UP TO 80%',
    label: 'Lower Energy Use',
    icon: (
      <>
        <rect x="7" y="4" width="10" height="17" rx="2" />
        <path d="M10 2h4M12 9l-2 4h4l-2 4" />
      </>
    ),
  },
]

function Hero() {
  return (
    <section className="hero">
      <img className="hero__photo" src="/images/hero.jpg" alt="Orange mushroom lamp glowing on a rock at sunset" />
      <div className="hero__fade" />

      <div className="hero__stats">
        {stats.map((s) => (
          <div className="hero__stat" key={s.label}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {s.icon}
            </svg>
            <div>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      <h1 className="hero__title">
        <span className="hero__script">M</span>ake Life Brighter
      </h1>
    </section>
  )
}

export default Hero
