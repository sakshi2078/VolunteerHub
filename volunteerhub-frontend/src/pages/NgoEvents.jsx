import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";

function NgoEvents() {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem("token");
      const ngoId = localStorage.getItem("userId");

      const response = await axios.get(
        `http://localhost:8080/events/ngo/${ngoId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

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
        <h2 className="section-title">My Created Events</h2>

        <div className="events-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              ngoEvent={true}
              refreshEvents={fetchEvents}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default NgoEvents;
