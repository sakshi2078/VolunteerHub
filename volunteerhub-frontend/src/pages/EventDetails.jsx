import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  CalendarDays,
  MapPin,
  Users,
  Briefcase,
  ArrowLeft,
} from "lucide-react";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/events/${id}`);

        setEvent(response.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchEvent();
  }, [id]);

  if (!event) {
    return (
      <section className="events-page">
        <div className="container">
          <h2>Loading...</h2>
        </div>
      </section>
    );
  }

  const handleRegister = async () => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      const response = await axios.post(
        "http://localhost:8080/events/register",
        {
          userId: Number(userId),
          eventId: event.id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(response.data);

      // refresh current event
      const updated = await axios.get(
        `http://localhost:8080/events/${event.id}`,
      );

      setEvent(updated.data);
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };

  const role = localStorage.getItem("role");

  return (
    <section className="event-details-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="event-details-card">
          <div className="event-banner"></div>

          <div className="event-content">
            <span className="event-status">{event.status}</span>

            <h1>{event.title}</h1>

            <p className="event-description">{event.description}</p>

            <div className="details-grid">
              <div>
                <MapPin size={18} />
                <span>
                  {event.location}, {event.city}
                </span>
              </div>

              <div>
                <CalendarDays size={18} />
                <span>{event.date}</span>
              </div>

              <div>
                <Briefcase size={18} />
                <span>{event.requiredSkills || "No Skills Required"}</span>
              </div>

              <div>
                <Users size={18} />
                <span>
                  {event.currentVolunteers} / {event.maxVolunteers} Volunteers
                </span>
              </div>
            </div>

            {role === "VOLUNTEER" && (
              <button className="event-btn" onClick={handleRegister}>
                Volunteer
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EventDetails;
