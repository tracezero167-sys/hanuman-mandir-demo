function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">About The Temple</h2>
        <div className="about-grid">
          <div className="about-card">
            <img 
              src="/images/Hanuman Battle picture HD.jpg" 
              alt="Divine Presence" 
              className="about-card-img"
            />
            <h3>Divine Presence</h3>
            <p>Experience the divine presence of Lord Hanuman, the embodiment of strength, devotion, and selfless service.</p>
          </div>
          <div className="about-card">
            <img 
              src="/images/Hanuman Ji's Lanka Dahan.jpg" 
              alt="Spiritual Heritage" 
              className="about-card-img"
            />
            <h3>Spiritual Heritage</h3>
            <p>A sacred place of worship that has been serving devotees for generations, preserving our rich spiritual traditions.</p>
          </div>
          <div className="about-card">
            <img 
              src="/images/RAM 🙏.jpg" 
              alt="Peace & Serenity" 
              className="about-card-img"
            />
            <h3>Peace & Serenity</h3>
            <p>Find inner peace and tranquility in the serene atmosphere of our temple, away from the hustle of daily life.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
