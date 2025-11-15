import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { register, login, me, logout} from '../controller/authController.js';
import { getMe } from '../service/authService.js'
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.post('/logout', logout);

export default router;