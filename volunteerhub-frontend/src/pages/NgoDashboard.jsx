import { useEffect, useState } from "react";
import axios from "axios";
import { CalendarDays, CheckCircle, Lock, Users, Plus } from "lucide-react";

function NgoDashboard() {
  const [dashboard, setDashboard] = useState(null);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/events/ngo/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setDashboard(response.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (!dashboard) return <h2>Loading...</h2>;

  return (
    <section className="dashboard-page">
      <div className="container">
        <div className="dashboard-hero">
          <div>
            <h1>Welcome back, {dashboard.ngoName} 👋</h1>

            <p>Manage your events and volunteers from one place.</p>
          </div>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <CalendarDays size={32} />

            <h4>Total Events</h4>

            <h2>{dashboard.totalEvents}</h2>
          </div>

          <div className="dashboard-card">
            <CheckCircle size={32} />

            <h4>Open Events</h4>

            <h2>{dashboard.openEvents}</h2>
          </div>

          <div className="dashboard-card">
            <Lock size={32} />

            <h4>Closed Events</h4>

            <h2>{dashboard.closedEvents}</h2>
          </div>

          <div className="dashboard-card">
            <Users size={32} />

            <h4>Total Volunteers</h4>

            <h2>{dashboard.totalVolunteers}</h2>
          </div>
        </div>

        <div className="dashboard-actions">
          <button className="create-event-btn">
            <Plus size={18} />
            Create Event
          </button>
        </div>

        <h2 className="section-title">Recent Events</h2>

        <div className="events-grid">
          {dashboard.recentEvents.map((event) => (
            <div key={event.id} className="event-card">
              <h3>{event.title}</h3>

              <p>{event.city}</p>

              <p>{event.date}</p>

              <span>{event.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NgoDashboard;
