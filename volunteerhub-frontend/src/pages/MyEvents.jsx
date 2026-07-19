import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";

function MyEvents() {
  const [events, setEvents] = useState([]);

  const fetchMyEvents = async () => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      const response = await axios.get(
        `http://localhost:8080/users/${userId}/events`,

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
    fetchMyEvents();
  }, []);

  return (
    <section className="events-page">
      <div className="container">
        <h2 className="section-title">My Events</h2>

        <div className="events-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onRegister={null}
              myEvent={true}
              refreshEvents={fetchMyEvents}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyEvents;
