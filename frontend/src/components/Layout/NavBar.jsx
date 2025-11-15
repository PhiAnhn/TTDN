import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./NavBar.css";

const NavBar = ({ user, setUser }) => {
  const navigate = useNavigate();
  const location = useLocation(); 
  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      setUser(null);
      navigate("/auth");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        WeatherApp
      </Link>

      <div className="nav-links">
        <Link
          to="/"
          className={`nav-item ${location.pathname === "/" ? "active" : ""}`}
        >
          Trang chủ
        </Link>
        <Link
          to="/weather"
          className={`nav-item ${location.pathname === "/weather" ? "active" : ""}`}
        >
          Thời tiết
        </Link>

        {user ? (
          <div className="user-menu">
            <span>Xin chào, <strong>{user.name}</strong></span>
            <button onClick={handleLogout} className="logout-btn">
              Đăng xuất
            </button>
          </div>
        ) : (
          <Link to="/auth" className="nav-item">
            Đăng nhập
          </Link>
        )}
      </div>
    </nav>
  );
};

export default NavBar;