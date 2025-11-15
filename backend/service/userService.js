import pool from '../config/db.js';

export const getUserById = async (userId) => {
  try {
    const id = parseInt(userId, 10);
    if (isNaN(id)) {
      throw new Error("ID không hợp lệ");
    }

    const result = await pool.query(
      'SELECT id, name, username, email, profile_picture FROM users WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      throw new Error("User not found");
    }

    const user = result.rows[0];
    const BASE_URL = "http://localhost:5000";

    if (user.profile_picture && !user.profile_picture.startsWith('http')) {
      user.profile_picture = `${BASE_URL}${user.profile_picture}`;
    }

    user.cover_photo = null;

    return user;
  } catch (error) {
    console.error("Lỗi trong getUserById:", error);
    throw error;
  }
};