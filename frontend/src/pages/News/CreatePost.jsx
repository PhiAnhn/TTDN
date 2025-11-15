
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Image as ImageIcon, X } from "lucide-react";
// import toast from "react-hot-toast";
// import "./CreatePost.css";

// const CreatePost = ({ user }) => {
//   const [content, setContent] = useState("");
//   const [images, setImages] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   if (!user) {
//     navigate("/auth");
//     return null;
//   }

//   const handleSubmit = async () => {
//     if (!content.trim() && images.length === 0) {
//       toast.error("Vui lòng nhập nội dung hoặc chọn ảnh");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("content", content);
//     images.forEach((img) => formData.append("images", img));

//     setLoading(true);
//     try {
//       await axios.post("/api/posts", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Đăng bài thành công!");
//       setContent("");
//       setImages([]);
//       navigate("/");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Lỗi khi đăng bài");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const removeImage = (i) => {
//     setImages(images.filter((_, index) => index !== i));
//   };

//   return (
//     <div className="create-post-page">
//       <div className="create-post-container">
//         {/* Header */}
//         <div className="create-post-header">
//           <button onClick={() => navigate(-1)} className="back-btn">
//             X
//           </button>
//           <h1>Create Post</h1>
//           <p>Share your thoughts with the world</p>
//         </div>

//         {/* Main Card */}
//         <div className="create-post-card">
//           {/* User Info */}
//           <div className="post-user-info">
//             <img
//               src={user.profile_picture || "/default-avatar.png"}
//               alt={user.name}
//               className="post-avatar"
//               onError={(e) => e.target.src = "/default-avatar.png"}
//             />
//             <div>
//               <div className="post-name">{user.name || "User"}</div>
//               <div className="post-username">@{user.username || "username"}</div>
//             </div>
//           </div>

//           {/* Textarea */}
//           <textarea
//             className="post-textarea"
//             placeholder="What's happening?"
//             value={content}
//             onChange={(e) => setContent(e.target.value)}
//             rows={6}
//           />

//           {/* Image Preview */}
//           {images.length > 0 && (
//             <div className="image-preview-grid">
//               {images.map((img, i) => (
//                 <div key={i} className="image-preview-item">
//                   <img src={URL.createObjectURL(img)} alt="Preview" />
//                   <button onClick={() => removeImage(i)} className="remove-img">
//                     <X size={16} />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Bottom Bar */}
//           <div className="post-bottom-bar">
//             <label htmlFor="image-upload" className="image-upload-btn">
//               <ImageIcon size={20} />
//             </label>
//             <input
//               id="image-upload"
//               type="file"
//               accept="image/*"
//               multiple
//               hidden
//               onChange={(e) => setImages([...images, ...Array.from(e.target.files)])}
//             />
//             <button
//               onClick={handleSubmit}
//               disabled={loading || (!content && images.length === 0)}
//               className="publish-btn"
//             >
//               {loading ? "Publishing..." : "Publish Post"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreatePost;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Image as ImageIcon, X } from "lucide-react";
import toast from "react-hot-toast";
import "./CreatePost.css";

const CreatePost = ({ user }) => {
  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!user) {
    navigate("/auth");
    return null;
  }

  const handleSubmit = async () => {
    if (!content.trim() && images.length === 0) {
      toast.error("Vui lòng nhập nội dung hoặc chọn ảnh");
      return;
    }

    const formData = new FormData();
    formData.append("content", content);
    images.forEach((img) => formData.append("images", img));

    setLoading(true);
    try {
      await axios.post("/api/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Đăng bài thành công!");
      setContent("");
      setImages([]);
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Lỗi khi đăng bài");
    } finally {
      setLoading(false);
    }
  };

  const removeImage = (i) => {
    setImages(images.filter((_, index) => index !== i));
  };

  return (
    <div className="create-post-page">
      <div className="create-post-container">
        {/* Header */}
        <div className="create-post-header">
          <button onClick={() => navigate(-1)} className="back-btn">
            X
          </button>
          <h1>Create Post</h1>
          <p>Share your thoughts with the world</p>
        </div>

        {/* Main Card */}
        <div className="create-post-card">
          {/* User Info */}
          
          <div className="post-user-info">
            <img
              src={user.profile_picture || "/default-avatar.png"}
              alt={user.name}
              className="post-avatar"
              onError={(e) => e.target.src = "/default-avatar.png"}
            />
            <div>
              <div className="post-name">{user.name}</div>
              <div className="post-username">@{user.username}</div> {/* FALLBACK USERNAME */}
            </div>
          </div>

          {/* Textarea */}
          <textarea
            className="post-textarea"
            placeholder="What's happening?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
          />

          {/* Image Preview */}
          {images.length > 0 && (
            <div className="image-preview-grid">
              {images.map((img, i) => (
                <div key={i} className="image-preview-item">
                  <img src={URL.createObjectURL(img)} alt="Preview" />
                  <button onClick={() => removeImage(i)} className="remove-img">
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Bar */}
          <div className="post-bottom-bar">
            <label htmlFor="image-upload" className="image-upload-btn">
              <ImageIcon size={20} />
            </label>
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(e) => setImages([...images, ...Array.from(e.target.files)])}
            />
            <button
              onClick={handleSubmit}
              disabled={loading || (!content && images.length === 0)}
              className="publish-btn"
            >
              {loading ? "Publishing..." : "Publish Post"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;