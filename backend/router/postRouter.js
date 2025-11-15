import express from "express";
import { getPosts, createPostController, getPostsByUser } from "../controller/postController.js";
// import { authMiddleware } from "../middleware/auth.js"; 
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getPosts);

router.get("/user/:userId", protect, getPostsByUser);

router.post("/", protect, createPostController);

export default router;