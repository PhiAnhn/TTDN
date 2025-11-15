import React from "react";
import "./PostCard.css";

const PostCard = ({ post }) => {
  if (!post) return null;

  const formatTime = (dateString) => {
    const now = new Date();
    const postDate = new Date(dateString);
    const diffInHours = Math.floor((now - postDate) / (1000 * 60 * 60));
    if (diffInHours < 24) return `${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d`;
  };

  return (
    <>
    <div className="post-card-modern">
      {/* Header */}
      <div className="post-header">
        <img
          src={post.user.profile_picture || "/default-avatar.png"}
          alt={post.user.name}
          className="post-avatar"
          onError={(e) => e.target.src = "/default-avatar.png"}
        />
        <div className="post-user-info">
          <div className="post-name-row">
            <span className="post-name">{post.user.name}</span>
          </div>
          <div className="post-meta">
            @{post.user.username} · {formatTime(post.created_at)}
          </div>
        </div>
      </div>

      {/* Content */}
      {post.content && (
        <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content }} />
      )}

      {/* Image */}
      {post.image_urls && post.image_urls.length > 0 && (
        <div className="post-image-container">
          <img
            src={post.image_urls[0]}
            alt="Post"
            className="post-image"
            onError={(e) => {
              console.log("Lỗi ảnh:", post.image_urls[0]);
              e.target.style.display = 'none';
            }}
          />
        </div>
      )}
    </div>
    </>
  );
};

export default PostCard;