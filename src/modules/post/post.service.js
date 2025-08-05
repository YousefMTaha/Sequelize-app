import { postModel } from '../../DB/Models/post.model.js';
import { userModel } from '../../DB/Models/User.model.js';

export const createPost = async (postData, authorId) => {
  try {
    const { title, content } = postData;
    
    const post = await postModel.create({
      title,
      content,
      authorId
    });

    return post;
  } catch (error) {
    throw error;
  }
};

export const getAllPosts = async () => {
  try {
    const posts = await postModel.findAll({
      include: [{
        model: userModel,
        as: 'author',
        attributes: ['id', 'username']
      }],
      order: [['createdAt', 'DESC']]
    });
    
    return posts;
  } catch (error) {
    throw error;
  }
};

export const getPostById = async (postId) => {
  try {
    const post = await postModel.findByPk(postId, {
      include: [{
        model: userModel,
        as: 'author',
        attributes: ['id', 'username']
      }]
    });
    
    if (!post) {
      throw new Error('Post not found');
    }
    
    return post;
  } catch (error) {
    throw error;
  }
};

export const updatePost = async (postId, updateData, authorId) => {
  try {
    const post = await postModel.findOne({
      where: { id: postId, authorId }
    });
    
    if (!post) {
      throw new Error('Post not found or you are not authorized to edit it');
    }

    await post.update(updateData);
    return post;
  } catch (error) {
    throw error;
  }
};

export const deletePost = async (postId, authorId) => {
  try {
    const post = await postModel.findOne({
      where: { id: postId, authorId }
    });
    
    if (!post) {
      throw new Error('Post not found or you are not authorized to delete it');
    }

    await post.destroy(); // Soft delete (paranoid: true)
    return { message: 'Post deleted successfully' };
  } catch (error) {
    throw error;
  }
};

export const getPostWithAuthor = async (postId) => {
  try {
    const post = await postModel.findByPk(postId, {
      include: [{
        model: userModel,
        as: 'author',
        attributes: ['id', 'username', 'email']
      }]
    });
    
    if (!post) {
      throw new Error('Post not found');
    }
    
    return post;
  } catch (error) {
    throw error;
  }
};
