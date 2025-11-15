// index.js
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from 'dotenv';
import authRoutes from './router/authRouter.js';
import weatherRoutes from './router/weatherRouter.js';
import postRouter from "./router/postRouter.js";
import userRouter from "./router/userRouter.js";
import path from 'path';
import { fileURLToPath } from 'url';

config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

//json() → urlencoded() → cookieParser() → cors()
app.use(express.json({ limit: '10mb' }));          
app.use(express.urlencoded({ extended: true }));   
app.use(cookieParser());                           
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use('/uploads', express.static('uploads'));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/posts', postRouter);
app.use('/api/users', userRouter);

app.get('/', (req, res) => {
    res.json({ message: 'Backend API đang chạy!' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});