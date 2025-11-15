import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

export const registerUser = async (name, email, password) => {
    const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
        throw new Error('Người dùng đã tồn tại');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await pool.query(
        'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
        [name, email, hashedPassword]
    );

    return { user: newUser.rows[0], token: generateToken(newUser.rows[0].id) };
};

export const loginUser = async (email, password) => {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
        throw new Error('Thông tin đăng nhập không hợp lệ');
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error('Thông tin đăng nhập không hợp lệ');
    }

    return {
        user: { id: user.id, name: user.name, email: user.email },
        token: generateToken(user.id)
    };
};

export const getMe = async (req, res) => {
    try {
      const userId = req.user.id;
      const result = await pool.query(
        'SELECT id, name, email, username, profile_picture FROM users WHERE id = $1',
        [userId]
      );
  
      if (result.rows.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }
  
      const user = result.rows[0];
      
      const BASE_URL = "http://localhost:5000";
      if (user.profile_picture && !user.profile_picture.startsWith('http')) {
        user.profile_picture = `${BASE_URL}${user.profile_picture}`;
      }
  
      res.json(user);
    } catch (error) {
      console.error("Lỗi getMe:", error);
      res.status(500).json({ message: error.message });
    }
  };