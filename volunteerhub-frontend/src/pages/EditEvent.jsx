import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditEvent() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [event, setEvent] = useState({
    title: "",
    description: "",
    location: "",
    city: "",
    date: "",
    maxVolunteers: "",
    requiredSkills: "",
    status: "",
  });

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(`http://localhost:8080/events/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEvent(response.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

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

      const response = await axios.put(
        `http://localhost:8080/events/${id}`,
        event,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Event Updated Successfully!");

      navigate("/ngo/events");
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data || "Something went wrong");
    }
  };

  return (
    <section className="form-page">
      <div className="form-container">
        <h2>Edit Event</h2>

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
            placeholder="Required Skills"
            value={event.requiredSkills}
            onChange={handleChange}
          />

          <select name="status" value={event.status} onChange={handleChange}>
            <option value="OPEN">OPEN</option>
            <option value="CLOSED">CLOSED</option>
          </select>

          <button type="submit">Update Event</button>
        </form>
      </div>
    </section>
  );
}

export default EditEvent;
