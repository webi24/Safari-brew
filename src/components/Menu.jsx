const categories = [
  {
    title: 'Signature Coffee',
    items: [
      { name: 'Kenyan AA Pour-Over', price: '450 KES', desc: 'Single-origin from Nyeri, bright & complex' },
      { name: 'Chai Masala Latte', price: '380 KES', desc: 'Spiced Kenyan chai meets espresso' },
      { name: 'Tusker Espresso', price: '350 KES', desc: 'Bold double shot with caramel notes' },
      { name: 'Mocha ya Kenya', price: '420 KES', desc: 'House chocolate & AA espresso' },
      { name: 'Iced Coffee Safari', price: '390 KES', desc: 'Cold-brewed 16 hr, served over ice' },
    ],
  },
  {
    title: ' Kenyan Specialties',
    items: [
      { name: 'Mandazi', price: '120 KES', desc: 'Fried dough, lightly sweetened, coconut dusted' },
      { name: 'Samosas (Beef / Veg)', price: '250 KES', desc: 'Crispy pastry with spiced filling' },
      { name: 'Nyama Choma Plate', price: '650 KES', desc: 'Grilled beef, kachumbari & ugali bites' },
      { name: 'Viazi Karai', price: '280 KES', desc: 'Spiced potato bites, tamarind dip' },
    ],
  },
  {
    title: 'Fresh & Light',
    items: [
      { name: 'Mango Tango Smoothie', price: '350 KES', desc: 'Fresh Kenyan mango, yogurt & honey' },
      { name: 'Dawa Juice', price: '280 KES', desc: 'Lime, honey, ginger & a touch of chilli' },
      { name: 'Coconut Zuri', price: '320 KES', desc: 'Young coconut water, mint & lime' },
    ],
  },
  {
    title: 'Desserts',
    items: [
      { name: 'Kaimati', price: '200 KES', desc: 'Golden dumplings, cardamom syrup' },
      { name: 'Chocolate & Coffee Cake', price: '380 KES', desc: 'Flourless, made with our house coffee' },
      { name: 'Fruit & Mandazi Platter', price: '450 KES', desc: 'Seasonal fruits, warm mandazi, honey' },
    ],
  },
]

export default function Menu() {
  return (
    <section id="menu" className="menu section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Menu</span>
          <h2 className="section-title">Taste the Richness of Kenya</h2>
          <p className="section-desc">
            From the highlands to your table &mdash; every dish tells a story.
          </p>
        </div>
        {categories.map((cat) => (
          <div key={cat.title} className="menu-category">
            <h3 className="menu-category-title">{cat.title}</h3>
            <div className="menu-items">
              {cat.items.map((item) => (
                <div key={item.name} className="menu-item">
                  <div className="menu-item-header">
                    <span className="menu-item-name">{item.name}</span>
                    <span className="menu-item-price">{item.price}</span>
                  </div>
                  <p className="menu-item-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
