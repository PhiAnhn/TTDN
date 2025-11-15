import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthForm from "./pages/Auth/AuthForm";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import HomePage from "./pages/Home/HomePage";
import WeatherPage from "./pages/Weather/WeatherPage";
import ProfilePage from "./pages/Users/ProfilePage";
import { useEffect, useState } from "react";
import axios from "axios";
import SideBar from "./components/Layout/SideBar";
import NotFound from "./components/Layout/NotFound";
import CreatePost from "./pages/News/CreatePost";
import './AppRouter.css';


axios.defaults.baseURL = "http://localhost:5000";
axios.defaults.withCredentials = true;
axios.defaults.headers.post['Content-Type'] = 'application/json';

export default function AppRouter() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get("/api/auth/me");
                console.log("USER từ /me:", res.data);
                setUser(res.data);
            } catch (err) {
                // KHÔNG gọi setUser(null) ở đây → tránh vòng lặp
                console.log("Chưa đăng nhập:", err.response?.data?.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <Router>
          <div className="app-container">
            <SideBar user={user} setUser={setUser} />
            <div className="main-content">
            <Routes>
                <Route path="/auth" element={<AuthForm />}>
                    <Route index element={<Login setUser={setUser} />} />
                    <Route path="register" element={<Register setUser={setUser} />} />
                </Route>
                <Route path="/createPost" element={<CreatePost user={user} />} />
                <Route path="/" element={<HomePage user={user}/>} />
                <Route path="/weather" element={<WeatherPage />} />
                <Route path="/profile/:profileId" element={<ProfilePage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            </div>
          </div>
        </Router>
    );
}