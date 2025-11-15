import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css"

const Login = ({ setUser }) => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const res = await axios.post("/api/auth/login", form, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            setUser(res.data.user);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Email hoặc mật khẩu không đúng");
        }
    };

    return (
<form onSubmit={handleSubmit} className="auth-form">
    <div className="info">
      <h2>Chào mừng trở lại!</h2>
      {error && <p className="auth-error">{error}</p>}

      <div className="input-group">
        <i className="fas fa-envelope"></i>
        <input
            type="email"
            placeholder=" "
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
        />
        <label>Email</label>
        </div>

        <div className="input-group">
        <i className="fas fa-lock"></i>
        <input
            type="password"
            placeholder=" "
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
        />
        <label>Mật khẩu</label>
</div>

      <button type="submit" className="auth-submit">
        Đăng nhập
      </button>
</div>
    </form>
    );
};

export default Login;