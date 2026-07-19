import { useEffect, useState } from "react";
import axios from "axios";
import { User, Building2, Mail, Phone, MapPin, Trash2 } from "lucide-react";

function AdminUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/users/admin/volunteers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setUsers(response.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this volunteer?")) return;

    try {
      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `http://localhost:8080/users/admin/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(response.data);

      fetchUsers();
    } catch (error) {
      alert(error.response?.data);
    }
  };

  return (
    <section className="events-page">
      <div className="container">
        <h2 className="section-title">👥 Volunteer Management</h2>

        <div className="events-grid">
          {users.map((user) => (
            <div className="admin-user-card" key={user.id}>
              <div className="admin-user-header">
                <div className="avatar volunteer-avatar">
                  <User size={28} />
                </div>

                <div>
                  <h3>{user.name}</h3>

                  <span className="role-badge volunteer-badge">Volunteer</span>
                </div>
              </div>

              <div className="admin-user-info">
                <p>
                  <Mail size={16} />
                  {user.email}
                </p>

                <p>
                  <Phone size={16} />
                  {user.phone}
                </p>

                <p>
                  <MapPin size={16} />
                  {user.city}
                </p>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteUser(user.id)}
              >
                <Trash2 size={16} />
                Delete Volunteer
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AdminUsers;
