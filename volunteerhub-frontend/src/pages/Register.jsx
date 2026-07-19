import { useState } from "react";
import axios from "axios";
import { Mail, Lock, PhoneCallIcon, LocationEdit } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [loading, setLoading] = useState(false);

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    role: "VOLUNTEER",
  });

  const handleChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:8080/users/register",
        registerData,
      );

      console.log(response.data);

      navigate("/login");
    } catch (error) {
      console.log(error);

      console.log(error.response);
      console.log(error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="container">
        <div className="auth-card">
          <h1>Create Your Account</h1>

          <p>Join VolunteerHub and start making a difference.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Name</label>
              <div className="input-box">
                <Mail size={18} />
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={registerData.name}
                  onChange={handleChange}
                />
              </div>

              <label>Email</label>
              <div className="input-box">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={registerData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-box">
                <Lock size={18} />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={registerData.password}
                  onChange={handleChange}
                />
              </div>

              <label>Phone number</label>
              <div className="input-box">
                <PhoneCallIcon size={18} />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  maxLength={10}
                  value={registerData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-group">
              <label>City</label>
              <div className="input-box">
                <LocationEdit size={18} />
                <input
                  type="text"
                  name="city"
                  placeholder="Enter your city"
                  value={registerData.city}
                  onChange={handleChange}
                />
              </div>

              <label>Role</label>
              <div className="input-box">
                <select
                  name="role"
                  value={registerData.role}
                  onChange={handleChange}
                >
                  <option value="VOLUNTEER">Volunteer</option>

                  <option value="NGO">NGO</option>
                </select>
              </div>
            </div>

            <button className="auth-btn" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Register;
