const images = [
  { label: 'Our Pour-Over Station', id: '1509042239860-f550ce710b93' },
  { label: 'Freshly Roasted Beans', id: '1498804103079-a6351b050096' },
  { label: 'The Coffee Bar', id: '1442512595331-e89e73853f31' },
  { label: 'Nyama Choma Platter', id: '1559496417-e7f25cb247f3' },
  { label: 'Morning Latte Art', id: '1495474472287-4d71bcdd2085' },
  { label: 'Cozy Cafe Corner', id: '1501339847302-ac426a4a7cbb' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Gallery</span>
          <h2 className="section-title">A Glimpse of Safari Brew</h2>
          <p className="section-desc">
            Moments captured at the intersection of great coffee and Kenyan culture.
          </p>
        </div>
        <div className="gallery-grid">
          {images.map(({ label, id }) => (
            <div key={id} className="gallery-item">
              <img
                className="gallery-img"
                src={`https://images.unsplash.com/photo-${id}?w=600&q=80&fit=crop`}
                srcSet={`https://images.unsplash.com/photo-${id}?w=400&q=70&fit=crop 400w, https://images.unsplash.com/photo-${id}?w=600&q=80&fit=crop 600w, https://images.unsplash.com/photo-${id}?w=900&q=85&fit=crop 900w`}
                sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                alt={label}
                loading="lazy"
              />
              <div className="gallery-overlay">
                <span className="gallery-label">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
