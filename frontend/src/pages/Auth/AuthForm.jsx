import { Outlet, Link, useLocation } from "react-router-dom";
import "./AuthForm.css";

export default function AuthForm() {
  const location = useLocation();
  const isLogin = location.pathname === "/auth" || location.pathname === "/auth/";

  return (
    <div className="auth-container">
      <div className="auth-background" />

      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <i className="fas fa-cloud-rain"></i>
          <span>AppTTDN</span>
        </div>

        {/* Toggle Switch */}
        <div className="auth-toggle">
          <Link
            to="/auth"
            className={`toggle-btn ${isLogin ? "active" : ""}`}
          >
            Đăng nhập
          </Link>
          <Link
            to="/auth/register"
            className={`toggle-btn ${!isLogin ? "active" : ""}`}
          >
            Đăng ký
          </Link>
          <div className={`toggle-slider ${isLogin ? "left" : "right"}`} />
        </div>

        {/* Form */}
        <div className="auth-form-wrapper">
          <Outlet />
        </div>
      </div>
    </div>
  );
}