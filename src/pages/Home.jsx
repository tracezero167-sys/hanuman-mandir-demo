function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-image">
          <img 
            src="/images/Hanuman Battle picture HD.jpg" 
            alt="Lord Hanuman Bajrangbali" 
            className="hanuman-img"
          />
        </div>
        <h1 className="hero-title">श्री इचेश्वर हनुमान मंदिर</h1>
        <h2 className="hero-subtitle">Shri Icheshwar Hanuman Mandhir</h2>
        <p className="hero-description">
          Welcome to the sacred abode of Lord Hanuman. Experience divine blessings and spiritual tranquility at our temple.
        </p>
        <div className="hero-buttons">
          <a href="/timings" className="btn btn-primary">Darshan Timings</a>
          <a href="/contact" className="btn btn-secondary">Visit Us</a>
        </div>
      </div>
    </section>
  )
}

export default Home
