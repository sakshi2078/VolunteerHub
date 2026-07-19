import { MapPin, CalendarDays, Users } from "lucide-react";

function FeaturedEvents() {
  const events = [
    {
      title: "Tree Plantation Drive",
      category: "Environment",
      city: "Mumbai",
      date: "25 July 2026",
      volunteers: "84 / 100",
    },
    {
      title: "Food Distribution",
      category: "Community",
      city: "Delhi",
      date: "30 July 2026",
      volunteers: "53 / 70",
    },
    {
      title: "Teaching for Children",
      category: "Education",
      city: "Pune",
      date: "2 August 2026",
      volunteers: "40 / 50",
    },
  ];

  return (
    <section className="featured-events">
      <div className="container">
        <p className="section-tag">Featured Opportunities</p>

        <h2 className="section-title">Start Making an Impact Today</h2>

        <p className="section-subtitle">
          Discover volunteering opportunities from trusted NGOs across India.
        </p>

        <div className="events-grid">
          {events.map((event, index) => (
            <div className="event-card" key={index}>
              <div className="event-image">
                {/* <img src={event.image} alt="" /> */}
              </div>
              <span className="event-category">{event.category}</span>
              <h3>{event.title}</h3>

              <div className="event-info">
                <span>
                  <MapPin size={16} />
                  {event.city}
                </span>

                <span>
                  <CalendarDays size={16} />
                  {event.date}
                </span>
              </div>

              <div className="event-progress">
                <div className="progress-label">
                  <span>Joined</span>
                  <span>{event.volunteers}</span>
                </div>

                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>
              </div>

              <button className="event-btn">Join Event</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedEvents;
