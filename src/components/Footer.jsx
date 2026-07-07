function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>श्री इचेश्वर हनुमान मंदिर</h3>
            <p>A sacred place of devotion and spirituality</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/timings">Timings</a></li>
              <li><a href="/services">Services</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <ul>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Shri Icheshwar Hanuman Mandhir. All rights reserved.</p>
          <p className="footer-mantra">ॐ श्री हनुमते नमः</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
