import express from "express";
import { createComment, getAllComments, getCommentById, getCommentsByPostId, updateComment, deleteComment } from "./comment.service.js";
import { authenticateToken, authorizeCommentOwner } from "../../utils/auth.js";

const router = express.Router();

// Create a new comment
router.post("/", authenticateToken, async (req, res) => {
  try {
    const { content, postId } = req.body;
    
    if (!content || !postId) {
      return res.status(400).json({ message: "Content and postId are required" });
    }

    const comment = await createComment({ content }, req.user.id, postId);
    res.status(201).json(comment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all comments
router.get("/", async (req, res) => {
  try {
    const comments = await getAllComments();
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get comment by ID
router.get("/:commentId", async (req, res) => {
  try {
    const { commentId } = req.params;
    const comment = await getCommentById(commentId);
    res.json(comment);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Get comments by post ID
router.get("/post/:postId", async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await getCommentsByPostId(postId);
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update comment
router.put("/:commentId", authenticateToken, authorizeCommentOwner, async (req, res) => {
  try {
    const { commentId } = req.params;
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ message: "Content is required" });
    }

    const comment = await updateComment(commentId, { content }, req.user.id);
    res.json(comment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete comment (soft delete)
router.delete("/:commentId", authenticateToken, authorizeCommentOwner, async (req, res) => {
  try {
    const { commentId } = req.params;
    const result = await deleteComment(commentId, req.user.id);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
