import { verifyToken } from './jwt.js';
import { userModel } from '../DB/Models/User.model.js';

export const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ message: 'Access token required' });
    }

    const decoded = verifyToken(token);
    const user = await userModel.findByPk(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

export const authorizePostOwner = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { postModel } = await import('../DB/Models/post.model.js');
    
    const post = await postModel.findByPk(postId);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.authorId !== req.user.id) {
      return res.status(403).json({ message: 'You can only edit your own posts' });
    }

    req.post = post;
    next();
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const authorizeCommentOwner = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    const { commentModel } = await import('../DB/Models/comment.model.js');
    
    const comment = await commentModel.findByPk(commentId);
    
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.userId !== req.user.id) {
      return res.status(403).json({ message: 'You can only edit your own comments' });
    }

    req.comment = comment;
    next();
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
}; 