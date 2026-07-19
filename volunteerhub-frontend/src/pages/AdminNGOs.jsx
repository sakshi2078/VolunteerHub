import { useEffect, useState } from "react";
import axios from "axios";
import { User, Building2, Mail, Phone, MapPin, Trash2 } from "lucide-react";

function AdminNGOs() {
  const [ngos, setNgos] = useState([]);

  const fetchNGOs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/users/admin/ngos",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setNgos(response.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  useEffect(() => {
    fetchNGOs();
  }, []);

  const deleteNGO = async (id) => {
    if (!window.confirm("Delete this NGO?")) return;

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

      fetchNGOs();
    } catch (error) {
      alert(error.response?.data);
    }
  };

  return (
    <section className="events-page">
      <div className="container">
        <h2 className="section-title">🏢 NGO Management</h2>

        <div className="events-grid">
          {ngos.map((ngo) => (
            <div className="admin-user-card" key={ngo.id}>
              <div className="admin-user-header">
                <div className="avatar ngo-avatar">
                  <Building2 size={28} />
                </div>

                <div>
                  <h3>{ngo.name}</h3>

                  <span className="role-badge ngo-badge">NGO</span>
                </div>
              </div>

              <div className="admin-user-info">
                <p>
                  <Mail size={16} />
                  {ngo.email}
                </p>

                <p>
                  <Phone size={16} />
                  {ngo.phone}
                </p>

                <p>
                  <MapPin size={16} />
                  {ngo.city}
                </p>
              </div>

              <button className="delete-btn" onClick={() => deleteNGO(ngo.id)}>
                <Trash2 size={16} />
                Delete NGO
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AdminNGOs;
