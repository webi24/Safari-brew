export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-greeting">Karibu &mdash; Welcome</p>
        <h1 className="hero-title">Experience the Spirit of Kenya in Every Cup</h1>
        <p className="hero-subtitle">
          Hand-selected AA beans from the highlands of Nyeri, roasted to perfection.
        </p>
        <div className="hero-actions">
          <a href="#menu" className="btn btn-primary">Explore Our Menu</a>
          <a href="#contact" className="btn btn-outline">Visit Us</a>
        </div>
      </div>
    </section>
  )
}
