import { userModel } from '../../DB/Models/User.model.js';
import { generateToken } from '../../utils/jwt.js';

export const registerUser = async (userData) => {
  try {
    const { username, email, password } = userData;
    
    // Check if user already exists
    const existingUser = await userModel.findOne({
      where: {
        [userModel.sequelize.Op.or]: [{ email }, { username }]
      }
    });

    if (existingUser) {
      throw new Error('User with this email or username already exists');
    }

    const user = await userModel.create({
      username,
      email,
      password
    });

    const token = generateToken(user.id);
    
    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      },
      token
    };
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (credentials) => {
  try {
    const { email, password } = credentials;
    
    const user = await userModel.findOne({ where: { email } });
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isValidPassword = await user.comparePassword(password);
    
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    const token = generateToken(user.id);
    
    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      },
      token
    };
  } catch (error) {
    throw error;
  }
};

export const getUserById = async (userId) => {
  try {
    const user = await userModel.findByPk(userId, {
      attributes: { exclude: ['password'] }
    });
    
    if (!user) {
      throw new Error('User not found');
    }
    
    return user;
  } catch (error) {
    throw error;
  }
};

export const getUserWithPostAndComments = async (userId, postId) => {
  try {
    const { postModel } = await import('../../DB/Models/post.model.js');
    const { commentModel } = await import('../../DB/Models/comment.model.js');
    
    const user = await userModel.findByPk(userId, {
      attributes: { exclude: ['password'] },
      include: [{
        model: postModel,
        as: 'posts',
        where: { id: postId },
        include: [{
          model: commentModel,
          as: 'comments',
          include: [{
            model: userModel,
            as: 'user',
            attributes: ['id', 'username']
          }]
        }]
      }]
    });
    
    if (!user) {
      throw new Error('User or post not found');
    }
    
    return user;
  } catch (error) {
    throw error;
  }
};
