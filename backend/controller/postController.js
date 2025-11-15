// backend/controllers/postController.js
import { fetchPosts, createPost, getPostsByUserId } from "../service/postService.js";
import { upload } from "../middleware/multerConfig.js";


export const getPosts = async (req, res) => {
  try {
    const userId = req.user?.id || null;
    const posts = await fetchPosts(userId);
    res.status(200).json(posts);
  } catch (error) {
    console.error("Lỗi controller:", error);
    res.status(500).json({ message: error.message });
  }
};

// TẠO BÀI VIẾT MỚI
export const createPostController = [
  upload.array('images', 4), // Upload tối đa 4 ảnh
  async (req, res) => {
    try {
      const { content } = req.body;
      const userId = req.user?.id; // Từ middleware auth

      if (!userId) {
        return res.status(401).json({ message: "Cần đăng nhập để tạo bài viết" });
      }

      if (!content && (!req.files || req.files.length === 0)) {
        return res.status(400).json({ message: "Nội dung hoặc ảnh là bắt buộc" });
      }

      // Lấy đường dẫn ảnh
      const imageUrls = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

      const newPost = await createPost(userId, content, imageUrls);
      res.status(201).json({ 
        message: "Tạo bài viết thành công",
        post: newPost 
      });
    } catch (error) {
      console.error("Lỗi tạo post:", error);
      res.status(500).json({ message: error.message });
    }
  }
];


export const getPostsByUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId, 10);
    if (isNaN(userId)) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const currentUserId = req.user?.id || null;
    const posts = await getPostsByUserId(userId, currentUserId); // SỬA: userId trước, currentUserId sau
    res.status(200).json(posts);
  } catch (error) {
    console.error("Lỗi controller getPostsByUser:", error);
    res.status(500).json({ message: error.message });
  }
};