import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";
import EventFilters from "../components/EventFilters";

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [skill, setSkill] = useState("");

  const cities = [...new Set(events.map((e) => e.city))];

  const skills = [
    ...new Set(events.map((e) => e.requiredSkills).filter(Boolean)),
  ];

  const filteredEvents = events.filter((event) => {
    const searchText = search.trim().toLowerCase();
    const matchesSearch =
      event.title?.toLowerCase().includes(searchText) ||
      event.description?.toLowerCase().includes(searchText) ||
      event.requiredSkills?.toLowerCase().includes(searchText);

    const matchesCity = city === "" || event.city === city;

    const matchesSkill = skill === "" || event.requiredSkills === skill;

    return matchesSearch && matchesCity && matchesSkill;
  });

  const fetchEvents = async () => {
    try {
      const response = await axios.get("http://localhost:8080/events");
      setEvents(response.data);
    } catch (error) {
      console.log(error.response?.status);
      console.log(error.response?.data);
    }
  };

  const handleRegister = async (eventId) => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      const response = await axios.post(
        "http://localhost:8080/events/register",
        {
          userId: Number(userId),
          eventId: eventId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(response.data);

      fetchEvents();
    } catch (error) {
      if (error.response?.status === 403) {
        alert("✅ You are already registered for this event.");
      } else {
        alert(error.response?.data || "Something went wrong.");
      }
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <section className="events-page">
      <div className="container">
        <p className="section-tag">Volunteer Opportunities</p>

        <h2 className="section-title">Find an Event Near You</h2>

        <p className="section-subtitle">
          Explore volunteering opportunities from NGOs across India.
        </p>

        <EventFilters
          search={search}
          setSearch={setSearch}
          city={city}
          setCity={setCity}
          skill={skill}
          setSkill={setSkill}
          cities={cities}
          skills={skills}
        />

        <div className="events-grid">
          {filteredEvents.length === 0 ? (
            <p className="no-events">No events found.</p>
          ) : (
            filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onRegister={handleRegister}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Events;
