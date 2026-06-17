export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Story</span>
          <h2 className="section-title">From Kenyan Highlands to Your Cup</h2>
          <p className="section-desc">
            Nestled in the heart of Nairobi, Safari Brew brings the rich heritage of
            Kenyan coffee to life.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon">&#127793;</div>
            <h3>Sourced with Purpose</h3>
            <p>
              We partner directly with smallholder farmers in Nyeri, Kirinyaga, and
              Murang&rsquo;a to bring you the finest single-origin AA beans.
            </p>
          </div>
          <div className="about-card">
            <div className="about-icon">&#127850;</div>
            <h3>Artisan Roasting</h3>
            <p>
              Every batch is small-batch roasted in Nairobi to highlight the bright
              acidity, full body, and floral notes Kenya is famous for.
            </p>
          </div>
          <div className="about-card">
            <div className="about-icon">&#129309;</div>
            <h3>Community First</h3>
            <p>
              We reinvest 10 % of our profits into coffee-growing communities &mdash;
              supporting schools, clean water, and sustainable farming.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
