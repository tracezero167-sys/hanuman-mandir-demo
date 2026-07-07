function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <h2 className="section-title">Temple Services</h2>
        <div className="services-header-image">
          <img 
            src="/images/download.jpg" 
            alt="Temple Services" 
            className="services-banner-img"
          />
        </div>
        <div className="services-list">
          <div className="service-item">
            <span className="service-icon">🎂</span>
            <div className="service-info">
              <h3>Birthday Celebrations</h3>
              <p>Celebrate your special day with divine blessings</p>
            </div>
          </div>
          <div className="service-item">
            <span className="service-icon">💒</span>
            <div className="service-info">
              <h3>Wedding Ceremonies</h3>
              <p>Sacred wedding ceremonies with traditional rituals</p>
            </div>
          </div>
          <div className="service-item">
            <span className="service-icon">🙏</span>
            <div className="service-info">
              <h3>Special Pujas</h3>
              <p>Customized pujas for specific occasions and needs</p>
            </div>
          </div>
          <div className="service-item">
            <span className="service-icon">📿</span>
            <div className="service-info">
              <h3>Abhishekam</h3>
              <p>Sacred bathing ceremony of the deity</p>
            </div>
          </div>
          <div className="service-item">
            <span className="service-icon">🎁</span>
            <div className="service-info">
              <h3>Annadanam</h3>
              <p>Free food distribution to devotees</p>
            </div>
          </div>
          <div className="service-item">
            <span className="service-icon">📖</span>
            <div className="service-info">
              <h3>Satsang & Bhajans</h3>
              <p>Spiritual gatherings and devotional singing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
