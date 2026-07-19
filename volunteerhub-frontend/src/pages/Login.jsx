import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

function Login() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/users/login",
        loginData,
      );

      localStorage.setItem("token", response.data.token);

      localStorage.setItem("userId", response.data.id);

      localStorage.setItem("role", response.data.role);

      localStorage.setItem("name", response.data.name);

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="auth-page">
      <div className="container">
        <div className="auth-card">
          <h1>Welcome Back 👋</h1>

          <p>Sign in to continue your volunteering journey.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email</label>

              <div className="input-box">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={loginData.email}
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
                  value={loginData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button className="auth-btn">Login</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Login;
