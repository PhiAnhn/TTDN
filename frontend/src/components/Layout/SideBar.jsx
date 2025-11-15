import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./Sidebar.css";

const SideBar = ({ user, setUser }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      setUser(null);
      navigate("/auth");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const menuItems = [
    { icon: "fa-home", label: "Trang chủ", path: "/" },
    { icon: "fa-cloud-rain", label: "Thời tiết", path: "/weather" },
    { icon: "fa-list-check", label: "To Do", path: "/todo" },
  ];

  return (
    <div className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <i className="fas fa-cloud-rain"></i>
        <span>AppTTDN</span>
      </div>

      {/* Menu */}
      <nav className="sidebar-menu">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className={`menu-item ${location.pathname === item.path ? "active" : ""}`}
          >
            <i className={`fas ${item.icon}`}></i>
            <span>{item.label}</span>
          </Link>
        ))}

        {/* PROFILE */}
        {user && (
          <Link
            to={`/profile/${user.id}`}
            className={`menu-item ${location.pathname.startsWith(`/profile/${user.id}`) ? "active" : ""}`}
          >
            <i className="fas fa-user"></i>
            <span>Hồ sơ</span>
          </Link>
        )}
      </nav>
      

      {/*Post Button */}
      <div className="create-post-sidebar-btn">
        <Link to="/createPost" className="create-post-btn">
          <span className="plus-icon">+</span>
          <span className="btn-text">Create Post</span>
        </Link>
      </div>

      {/* User / Logout */}
      <div className="sidebar-bottom">
        {user ? (
          <div className="user-info">
            <span>Xin chào, <strong>{user.name}</strong></span>
            <button onClick={handleLogout} className="logout-btn">
              <i className="fas fa-sign-out-alt"></i> Đăng xuất
            </button>
          </div>
        ) : (
          <Link to="/auth" className="menu-item">
            <i className="fas fa-sign-in-alt"></i>
            <span>Đăng nhập</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default SideBar;