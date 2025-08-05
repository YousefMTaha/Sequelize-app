# Facebook Clone API

A simple Facebook-like API built with Express.js and Sequelize, featuring user management, posts, and comments.

## Features

- User registration and authentication with JWT
- CRUD operations for posts and comments
- Soft delete functionality
- Password hashing with bcrypt
- Authorization middleware for post/comment ownership
- Special endpoints for complex queries

## Requirements

- Node.js
- MySQL database
- npm packages: express, sequelize, bcryptjs, jsonwebtoken, cors

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure your MySQL database in `src/DB/db.connection.js`

3. Start the server:
```bash
npm run start:dev
```

## API Endpoints

### Authentication

#### Register User
- **POST** `/users/register`
- **Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
- **POST** `/users/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Logout User
- **POST** `/users/logout`
- **Headers:** `Authorization: Bearer <token>`

### Users

#### Get User by ID
- **GET** `/users/:userId`
- **Headers:** `Authorization: Bearer <token>`

#### Get User with Specific Post and Comments
- **GET** `/users/:userId/posts/:postId`
- **Headers:** `Authorization: Bearer <token>`

### Posts

#### Create Post
- **POST** `/posts`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "title": "My First Post",
  "content": "This is the content of my post"
}
```

#### Get All Posts
- **GET** `/posts`

#### Get Post by ID
- **GET** `/posts/:postId`

#### Update Post
- **PUT** `/posts/:postId`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "title": "Updated Title",
  "content": "Updated content"
}
```

#### Delete Post (Soft Delete)
- **DELETE** `/posts/:postId`
- **Headers:** `Authorization: Bearer <token>`

#### Get Post with Author
- **GET** `/posts/:postId/with-author`

### Comments

#### Create Comment
- **POST** `/comments`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "content": "Great post!",
  "postId": 1
}
```

#### Get All Comments
- **GET** `/comments`

#### Get Comment by ID
- **GET** `/comments/:commentId`

#### Get Comments by Post ID
- **GET** `/comments/post/:postId`

#### Update Comment
- **PUT** `/comments/:commentId`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "content": "Updated comment"
}
```

#### Delete Comment (Soft Delete)
- **DELETE** `/comments/:commentId`
- **Headers:** `Authorization: Bearer <token>`

## Database Models

### User Model
- `username` (unique, required)
- `email` (unique, required)
- `password` (hashed, required)

### Post Model
- `title` (required)
- `content` (required)
- `authorId` (foreign key to User)

### Comment Model
- `content` (required)
- `postId` (foreign key to Post)
- `userId` (foreign key to User)

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Authorization middleware for post/comment ownership
- Soft delete functionality
- Input validation

## Error Handling

The API includes comprehensive error handling for:
- Invalid credentials
- Unauthorized access
- Resource not found
- Validation errors
- Database errors

## Testing the API

You can test the API using tools like Postman or curl. Make sure to:

1. Register a user first
2. Use the returned JWT token in the Authorization header
3. Create posts and comments
4. Test the special endpoints

Example curl commands:

```bash
# Register user
curl -X POST http://localhost:3000/users/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Create post (use token from login response)
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"Test Post","content":"This is a test post"}'
``` 