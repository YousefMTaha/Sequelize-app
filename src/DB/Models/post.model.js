import { DataTypes } from "sequelize";
import { sequelize } from "../db.connection.js";
import { userModel } from "./User.model.js";

export const postModel = sequelize.define(
  "Post",
  {
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        len: { args: [1, 200], msg: "Title must be between 1 and 200 characters" }
      }
    },

    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        len: { args: [1, 5000], msg: "Content must be between 1 and 5000 characters" }
      }
    }
  },
  {
    paranoid: true
  }
);

// Define associations
postModel.belongsTo(userModel, { as: 'author', foreignKey: 'authorId' });
userModel.hasMany(postModel, { as: 'posts', foreignKey: 'authorId' });
