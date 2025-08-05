import express from "express";
import cors from "cors";
import { testDBConnection, DBSync } from "./DB/db.connection.js";
import userController from "./modules/user/user.controller.js";
import postController from "./modules/post/post.controller.js";
import commentController from "./modules/comment/comment.controller.js";

// Import models to ensure they are registered
import "./DB/Models/User.model.js";
import "./DB/Models/post.model.js";
import "./DB/Models/comment.model.js";

function bootstrap() {
  const app = express();
  const port = 3000;

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // check DB connection
  testDBConnection();

  // sync Models
  DBSync();

  // APIs routing
  app.use("/users", userController);
  app.use("/posts", postController);
  app.use("/comments", commentController);

  // 404 handler
  app.use("/*d", (req, res) => {
    res.status(404).json({ message: "Route not found" });
  });

  app.listen(port, () =>
    console.log(`Facebook API listening on port ${port}!`)
  );
}

export default bootstrap;
