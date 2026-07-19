import { CalendarDays, Building2, Clock3, MapPinned } from "lucide-react";

const stats = [
  {
    icon: <CalendarDays size={34} />,
    number: "500+",
    label: "Events Organized",
  },
  {
    icon: <Building2 size={34} />,
    number: "120+",
    label: "Verified NGOs",
  },
  {
    icon: <Clock3 size={34} />,
    number: "15K+",
    label: "Volunteer Hours",
  },
  {
    icon: <MapPinned size={34} />,
    number: "25+",
    label: "Cities Covered",
  },
];

function ImpactStats() {
  return (
    <section className="impact-section">
      <div className="container">
        <p className="section-tag">Our Impact</p>

        <h2 className="section-title">Small Actions. Massive Impact.</h2>

        <p className="section-subtitle">
          Together we're building stronger communities across India.
        </p>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-icon">{stat.icon}</div>

              <h3>{stat.number}</h3>

              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ImpactStats;
