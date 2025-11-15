import { getUserById } from '../service/userService.js';

export const getUserProfile = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const user = await getUserById(id);
    res.json(user);
  } catch (error) {
    console.error("Lỗi getUserProfile:", error); 

    if (error.message === "User not found") {
      return res.status(404).json({ message: "User not found" });
    }
    if (error.message === "ID không hợp lệ") {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    res.status(500).json({ 
      message: "Lỗi server", 
      error: error.message 
    });
  }
};