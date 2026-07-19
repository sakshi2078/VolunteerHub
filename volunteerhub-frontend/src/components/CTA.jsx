import { ArrowRight } from "lucide-react";

function CTA() {
  return (
    <section className="cta-section">
      <div className="container">

        <div className="cta-card">

          <p className="section-tag">
            Join The Movement
          </p>

          <h2>
            Ready to Make a Difference?
          </h2>

          <p>
            VolunteerHub connects passionate people with trusted NGOs.
            Start your volunteering journey today.
          </p>

          <div className="cta-buttons">

            <button className="primary-btn">
              Become a Volunteer
            </button>

            <button className="secondary-btn">
              Explore Events
              <ArrowRight size={18}/>
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CTA;