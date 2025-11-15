import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = ({ setUser }) => {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!form.name || !form.email || !form.password) {
            setError("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        try {
            const res = await axios.post("/api/auth/register", form, {
                headers: {
                    'Content-Type': 'application/json'  
                }
            });
            setUser(res.data.user);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Đăng ký thất bại");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="auth-form">
        <div className="info">
            <h2>Đăng ký</h2>
            {error && <p className="error">{error}</p>}

            <div className="input-group">
                <i className="fas fa-user"></i>
                <input
                    type="text"
                    placeholder=" "
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />
                <label>Họ tên</label>
                </div>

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
            <button type="submit" className="auth-submit">Đăng ký</button>
            </div>    
        </form>
    );
};

export default Register;