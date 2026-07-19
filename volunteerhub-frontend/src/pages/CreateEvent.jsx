import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateEvent() {
  const navigate = useNavigate();

  const [event, setEvent] = useState({
    title: "",
    description: "",
    location: "",
    city: "",
    date: "",
    maxVolunteers: "",
    requiredSkills: "",
  });

  const handleChange = (e) => {
    setEvent({
      ...event,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post("http://localhost:8080/events", event, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Event Created Successfully!");

      navigate("/ngo/events");
    } catch (error) {
      console.log(error.response?.data);

      alert(error.response?.data || "Something went wrong");
    }
  };

  return (
    <section className="form-page">
      <div className="form-container">
        <h2>Create Event</h2>

        <p className="form-subtitle">
          Organize a volunteering opportunity for people across India.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={event.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={event.description}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={event.location}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={event.city}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={event.date}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="maxVolunteers"
            placeholder="Maximum Volunteers"
            value={event.maxVolunteers}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="requiredSkills"
            placeholder="Required Skills (Optional)"
            value={event.requiredSkills}
            onChange={handleChange}
          />

          <button type="submit">Create Event</button>
        </form>
      </div>
    </section>
  );
}

export default CreateEvent;
