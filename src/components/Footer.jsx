export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="logo-icon">&#9749;</span>
            <span className="logo-text">Safari Brew</span>
            <p>
              Celebrating Kenya&rsquo;s finest coffee, rich culture, and
              warm hospitality. Asante sana for your visit!
            </p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Visit Us</h4>
            <ul>
              <li>Karen Hub, Nairobi</li>
              <li>Mon&ndash;Sat: 6:30 AM &ndash; 8 PM</li>
              <li>Sun: 8 AM &ndash; 6 PM</li>
              <li>+254 712 345 678</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Safari Brew. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
