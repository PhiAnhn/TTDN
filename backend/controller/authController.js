import { registerUser, loginUser, getMe } from '../service/authService.js';

const cookieOptions = {
    httpOnly: true,
    secure: false,                 
    sameSite: 'lax',                  
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: '/',
};

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Vui lòng nhập đủ thông tin' });
        }

        const { user, token } = await registerUser(name, email, password);
        res.cookie('token', token, cookieOptions);
        res.status(201).json({ user });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Vui lòng nhập đủ thông tin' });
        }

        const { user, token } = await loginUser(email, password);
        res.cookie('token', token, cookieOptions);
        res.json({ user });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const me = async (req, res) => {
    res.json(req.user);
};



export const logout = (req, res) => {
    res.cookie('token', '', { ...cookieOptions, maxAge: 1 });
    res.json({ message: 'Đăng xuất thành công' });
};