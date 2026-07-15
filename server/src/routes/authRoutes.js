import express from "express";

import {
    getProfile,
    updateProfile,
    followUser,
    unfollowUser
} from "../controllers/userController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/me", protect, getMe);

router.put("/follow/:id", protect, followUser);

router.put("/unfollow/:id", protect, unfollowUser);

export default router;