import { Calendar, Users, Building2, ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-left">
          <span className="hero-badge">🌱 Make a Difference Today</span>

          <h1>
            Connecting
            <br />
            Volunteers
            <br />
            With Causes
            <br />
            That Matter.
          </h1>

          <p>
            VolunteerHub helps passionate volunteers discover meaningful
            opportunities while empowering NGOs to organize impactful community
            events across India.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Explore Events
              <ArrowRight size={18} />
            </button>

            <button className="secondary-btn">Become an NGO</button>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-event-card">
            <span className="hero-event-badge">Upcoming Event</span>

            <h3>Tree Plantation Drive</h3>

            <p>
              <Calendar size={16} />
              Mumbai • 25 July 2026
            </p>

            <div className="hero-progress">
              <div className="hero-progress-fill"></div>
            </div>

            <span className="joined">84 / 100 Volunteers Joined</span>
          </div>

          <div className="floating-card volunteers">
            <Users size={22} />
            <h3>2300+</h3>
            <p>Active Volunteers</p>
          </div>

          <div className="floating-card ngos">
            <Building2 size={22} />
            <h3>180+</h3>
            <p>NGOs Registered</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
