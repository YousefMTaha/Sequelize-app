import { commentModel } from '../../DB/Models/comment.model.js';
import { userModel } from '../../DB/Models/User.model.js';
import { postModel } from '../../DB/Models/post.model.js';

export const createComment = async (commentData, userId, postId) => {
  try {
    const { content } = commentData;
    
    // Check if post exists
    const post = await postModel.findByPk(postId);
    if (!post) {
      throw new Error('Post not found');
    }
    
    const comment = await commentModel.create({
      content,
      userId,
      postId
    });

    return comment;
  } catch (error) {
    throw error;
  }
};

export const getAllComments = async () => {
  try {
    const comments = await commentModel.findAll({
      include: [
        {
          model: userModel,
          as: 'user',
          attributes: ['id', 'username']
        },
        {
          model: postModel,
          as: 'post',
          attributes: ['id', 'title']
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    return comments;
  } catch (error) {
    throw error;
  }
};

export const getCommentById = async (commentId) => {
  try {
    const comment = await commentModel.findByPk(commentId, {
      include: [
        {
          model: userModel,
          as: 'user',
          attributes: ['id', 'username']
        },
        {
          model: postModel,
          as: 'post',
          attributes: ['id', 'title']
        }
      ]
    });
    
    if (!comment) {
      throw new Error('Comment not found');
    }
    
    return comment;
  } catch (error) {
    throw error;
  }
};

export const getCommentsByPostId = async (postId) => {
  try {
    const comments = await commentModel.findAll({
      where: { postId },
      include: [{
        model: userModel,
        as: 'user',
        attributes: ['id', 'username']
      }],
      order: [['createdAt', 'ASC']]
    });
    
    return comments;
  } catch (error) {
    throw error;
  }
};

export const updateComment = async (commentId, updateData, userId) => {
  try {
    const comment = await commentModel.findOne({
      where: { id: commentId, userId }
    });
    
    if (!comment) {
      throw new Error('Comment not found or you are not authorized to edit it');
    }

    await comment.update(updateData);
    return comment;
  } catch (error) {
    throw error;
  }
};

export const deleteComment = async (commentId, userId) => {
  try {
    const comment = await commentModel.findOne({
      where: { id: commentId, userId }
    });
    
    if (!comment) {
      throw new Error('Comment not found or you are not authorized to delete it');
    }

    await comment.destroy(); // Soft delete (paranoid: true)
    return { message: 'Comment deleted successfully' };
  } catch (error) {
    throw error;
  }
};
