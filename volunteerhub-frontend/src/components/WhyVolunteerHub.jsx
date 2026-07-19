import { ShieldCheck, CalendarCheck2, Award } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={42} />,
    title: "Verified NGOs",
    description:
      "Every organization is verified so volunteers can confidently participate in meaningful causes.",
  },
  {
    icon: <CalendarCheck2 size={42} />,
    title: "Easy Event Registration",
    description:
      "Find opportunities near you and join events with just a few clicks.",
  },
  {
    icon: <Award size={42} />,
    title: "Build Your Portfolio",
    description:
      "Track volunteering hours, earn certificates, and showcase your social impact.",
  },
];

function WhyVolunteerHub() {
  return (
    <section className="why-section">
      <div className="container">
        <p className="section-tag">Why Choose VolunteerHub</p>

        <h2 className="section-title">Everything You Need To Volunteer</h2>

        <p className="section-subtitle">
          Connecting passionate volunteers with trusted NGOs across India.
        </p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyVolunteerHub;
