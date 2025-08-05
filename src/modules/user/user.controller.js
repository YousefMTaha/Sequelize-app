import express from "express";
import {
  registerUser,
  loginUser,
  getUserById,
  getUserWithPostAndComments,
} from "./user.service.js";
import { authenticateToken } from "../../utils/auth.js";

const router = express.Router();

// Register new user
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await registerUser({ username, email, password });
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Login user
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const result = await loginUser({ email, password });
    res.json(result);
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

// Logout (client-side token removal)
router.post("/logout", authenticateToken, (req, res) => {
  res.json({ message: "Logged out successfully" });
});

// Get user by ID
router.get("/:userId", authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await getUserById(userId);
    res.json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Special endpoint: Get specific user with specific post and comments
router.get("/:userId/posts/:postId", authenticateToken, async (req, res) => {
  try {
    const { userId, postId } = req.params;
    const user = await getUserWithPostAndComments(userId, postId);
    res.json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

export default router;
