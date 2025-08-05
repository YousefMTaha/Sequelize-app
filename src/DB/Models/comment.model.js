import { DataTypes } from "sequelize";
import { sequelize } from "../db.connection.js";
import { userModel } from "./User.model.js";
import { postModel } from "./post.model.js";

export const commentModel = sequelize.define(
  "Comment",
  {
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        len: { args: [1, 1000], msg: "Comment must be between 1 and 1000 characters" }
      }
    }
  },
  {
    paranoid: true
  }
);

// Define associations
commentModel.belongsTo(userModel, { as: 'user', foreignKey: 'userId' });
commentModel.belongsTo(postModel, { as: 'post', foreignKey: 'postId' });

userModel.hasMany(commentModel, { as: 'comments', foreignKey: 'userId' });
postModel.hasMany(commentModel, { as: 'comments', foreignKey: 'postId' });
