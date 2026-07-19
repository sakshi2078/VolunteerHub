import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";

function AdminEvents() {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get("http://localhost:8080/events", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEvents(response.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <section className="events-page">
      <div className="container">
        <h2 className="section-title">Manage Events</h2>

        <div className="events-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              ngoEvent={true}
              adminEvent={true}
              refreshEvents={fetchEvents}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AdminEvents;
