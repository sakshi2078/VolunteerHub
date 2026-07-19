import { useEffect, useState } from "react";
import axios from "axios";
import { User, Mail, Phone, MapPin, CalendarDays, Users } from "lucide-react";

function Profile() {
  const [profile, setProfile] = useState(null);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get("http://localhost:8080/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProfile(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!profile) return <h2>Loading...</h2>;

  return (
    <section className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">
          <User size={70} />
        </div>

        <h2>{profile.name}</h2>

        <span className="profile-role">{profile.role}</span>

        <div className="profile-info">
          <p>
            <Mail size={18} />
            {profile.email}
          </p>

          <p>
            <Phone size={18} />
            {profile.phone}
          </p>

          <p>
            <MapPin size={18} />
            {profile.city}
          </p>
        </div>

        <div className="profile-stats">
          <div className="stat-box">
            <CalendarDays size={25} />
            <h3>{profile.totalEvents}</h3>
            <p>{profile.role === "NGO" ? "Events Created" : "Events Joined"}</p>
          </div>

          <div className="stat-box">
            <Users size={25} />
            <h3>{profile.totalVolunteers}</h3>
            <p>{profile.role === "NGO" ? "Volunteers" : "Volunteer Hours"}</p>
          </div>
        </div>

        <button className="edit-profile-btn">Edit Profile</button>
      </div>
    </section>
  );
}

export default Profile;
