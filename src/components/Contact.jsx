export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title">Visit or Reach Out</h2>
          <p className="section-desc">
            We&rsquo;d love to hear from you &mdash; whether it&rsquo;s a booking,
            a question, or just to say hello.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-detail">
              <span className="contact-icon">&#128205;</span>
              <div>
                <h4>Location</h4>
                <p>Karen Hub, Nairobi, Kenya</p>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">&#128337;</span>
              <div>
                <h4>Hours</h4>
                <p>Mon &ndash; Sat: 6:30 AM &ndash; 8:00 PM</p>
                <p>Sunday: 8:00 AM &ndash; 6:00 PM</p>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">&#9742;</span>
              <div>
                <h4>Phone</h4>
                <p>+254 712 345 678</p>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">&#9993;</span>
              <div>
                <h4>Email</h4>
                <p>hello@safaribrew.ke</p>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Email Address" required />
            </div>
            <input type="text" placeholder="Subject" />
            <textarea rows={5} placeholder="Your Message..." required />
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}
