import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  Building2,
  CalendarDays,
  CheckCircle,
  Lock,
} from "lucide-react";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/users/admin/dashboard",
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

  if (!dashboard) {
    return <h2>Loading...</h2>;
  }

  return (
    <section className="dashboard-page">
      <div className="container">
        <div className="dashboard-hero">
          <div>
            <h1>Welcome back, Admin 👋</h1>

            <p>
              Manage volunteers, NGOs, and events across VolunteerHub.
            </p>
          </div>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <Users size={32} />

            <h4>Total Users</h4>

            <h2>{dashboard.totalUsers}</h2>
          </div>

          <div className="dashboard-card">
            <Building2 size={32} />

            <h4>Total NGOs</h4>

            <h2>{dashboard.totalNGOs}</h2>
          </div>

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
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;