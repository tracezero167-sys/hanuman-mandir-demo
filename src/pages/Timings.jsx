function Timings() {
  return (
    <section id="timings" className="section timings-section">
      <div className="container">
        <h2 className="section-title">Darshan & Aarti Timings</h2>
        <div className="timings-header-image">
          <img 
            src="/images/lkjh.jpg" 
            alt="Hanuman Ji" 
            className="timings-banner-img"
          />
        </div>
        <div className="timings-grid">
          <div className="timing-card">
            <div className="timing-icon">🌅</div>
            <h3>Morning Darshan</h3>
            <p className="time">5:00 AM - 12:00 PM</p>
            <p className="detail">Start your day with divine blessings</p>
          </div>
          <div className="timing-card">
            <div className="timing-icon">🌆</div>
            <h3>Evening Darshan</h3>
            <p className="time">4:00 PM - 9:00 PM</p>
            <p className="detail">End your day with spiritual peace</p>
          </div>
          <div className="timing-card">
            <div className="timing-icon">🔔</div>
            <h3>Morning Aarti</h3>
            <p className="time">6:00 AM</p>
            <p className="detail">Witness the sacred morning ritual</p>
          </div>
          <div className="timing-card">
            <div className="timing-icon">🪔</div>
            <h3>Evening Aarti</h3>
            <p className="time">7:30 PM</p>
            <p className="detail">Experience the divine evening aarti</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timings
