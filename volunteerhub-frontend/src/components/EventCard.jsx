import { MapPin, CalendarDays, Users, Briefcase } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EventCard({
  event,
  onRegister,
  myEvent,
  ngoEvent,
  adminEvent,
  refreshEvents,
}) {
  const navigate = useNavigate();

  const handleCancel = async () => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      const response = await axios.delete(
        `http://localhost:8080/users/${userId}/events/${event.id}`,

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(response.data);

      refreshEvents();
    } catch (error) {
      console.log(error);
      alert(error.response?.data || error.message);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Delete this event?");

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `http://localhost:8080/events/${event.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(response.data);

      refreshEvents();
    } catch (error) {
      alert(error.response?.data);
    }
  };

  return (
    <div className="event-card" onClick={() => navigate(`/events/${event.id}`)}>
      <div className="event-image"></div>

      <span className="event-status">{event.status}</span>

      <h3>{event.title}</h3>

      <p className="event-description">{event.description}</p>

      <div className="event-info">
        <span>
          <MapPin size={16} />
          {event.city}
        </span>

        <span>
          <CalendarDays size={16} />
          {event.date}
        </span>

        <span>
          <Briefcase size={16} />
          {event.requiredSkills || "No Skills Required"}
        </span>

        <span>
          <Users size={16} />
          {event.currentVolunteers} / {event.maxVolunteers}
        </span>
      </div>

      {ngoEvent ? (
        <div className="ngo-actions">
          <button
            className="edit-btn"
            onClick={(e) => {
              e.stopPropagation();

              if (adminEvent) {
                navigate(`/admin/edit/${event.id}`);
              } else {
                navigate(`/ngo/edit/${event.id}`);
              }
            }}
          >
            Edit
          </button>
          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete();
            }}
          >
            Delete
          </button>
        </div>
      ) : myEvent ? (
        <button
          className="event-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleCancel();
          }}
        >
          Cancel Registration
        </button>
      ) : (
        <button
          className="event-btn"
          onClick={(e) => {
            e.stopPropagation();
            onRegister(event.id);
          }}
        >
          Volunteer
        </button>
      )}
    </div>
  );
}

export default EventCard;
