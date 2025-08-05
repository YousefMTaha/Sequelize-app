import express from "express";
import { createPost, getAllPosts, getPostById, updatePost, deletePost, getPostWithAuthor } from "./post.service.js";
import { authenticateToken, authorizePostOwner } from "../../utils/auth.js";

const router = express.Router();

// Create a new post
router.post("/", authenticateToken, async (req, res) => {
  try {
    const { title, content } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const post = await createPost({ title, content }, req.user.id);
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all posts
router.get("/", async (req, res) => {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get post by ID
router.get("/:postId", async (req, res) => {
  try {
    const { postId } = req.params;
    const post = await getPostById(postId);
    res.json(post);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Update post
router.put("/:postId", authenticateToken, authorizePostOwner, async (req, res) => {
  try {
    const { postId } = req.params;
    const { title, content } = req.body;
    
    if (!title && !content) {
      return res.status(400).json({ message: "At least title or content must be provided" });
    }

    const updateData = {};
    if (title) updateData.title = title;
    if (content) updateData.content = content;

    const post = await updatePost(postId, updateData, req.user.id);
    res.json(post);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete post (soft delete)
router.delete("/:postId", authenticateToken, authorizePostOwner, async (req, res) => {
  try {
    const { postId } = req.params;
    const result = await deletePost(postId, req.user.id);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Special endpoint: Get specific post with author
router.get("/:postId/with-author", async (req, res) => {
  try {
    const { postId } = req.params;
    const post = await getPostWithAuthor(postId);
    res.json(post);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

export default router;
