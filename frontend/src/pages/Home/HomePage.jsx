import { useEffect, useState } from "react";
import PostCard from "../../components/News/PostCard";
import "./HomePage.css";

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const fetchPosts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/posts");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error("Lỗi lấy bài viết:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <div className="loading">Đang tải bài viết...</div>;

  return (
    <div className="home">
      <main>
        <h1>Bài viết mới</h1>
        <div></div>
        <div className="posts-list">
          {posts.length > 0 ? (
            posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <p>Chưa có bài viết nào.</p>
          )}
        </div>
      </main>
    </div>
  );
}