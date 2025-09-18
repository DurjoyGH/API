const express = require('express')
const { registerUser, loginUser } = require('../controllers/userController')
const User = require('../models/user')

const router = express.Router()

/**
 * @swagger
 * /api/user/all:
 *   get:
 *     summary: Get all users
 *     description: Retrieve a list of all registered users (passwords excluded for security)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully retrieved list of users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UserResponse'
 *             example:
 *               - _id: "64f8a1b2c3d4e5f6789012ab"
 *                 name: "John Doe"
 *                 email: "john.doe@example.com"
 *                 createdAt: "2024-01-15T10:30:00.000Z"
 *                 updatedAt: "2024-01-15T10:30:00.000Z"
 *               - _id: "64f8a1b2c3d4e5f6789012ac"
 *                 name: "Jane Smith"
 *                 email: "jane.smith@example.com"
 *                 createdAt: "2024-01-16T09:15:00.000Z"
 *                 updatedAt: "2024-01-16T09:15:00.000Z"
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.get("/all", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error: error.message });
  }
});

/**
 * @swagger
 * /api/user/register:
 *   post:
 *     summary: Register a new user
 *     description: Create a new user account with name, email, and password
 *     tags: [Authentication]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserRegistration'
 *           example:
 *             name: "John Doe"
 *             email: "john.doe@example.com"
 *             password: "securePassword123"
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *             example:
 *               message: "User registered successfully"
 *               user:
 *                 _id: "64f8a1b2c3d4e5f6789012ab"
 *                 name: "John Doe"
 *                 email: "john.doe@example.com"
 *                 createdAt: "2024-01-15T10:30:00.000Z"
 *                 updatedAt: "2024-01-15T10:30:00.000Z"
 *               token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       409:
 *         description: User already exists
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "User already exists"
 *               error: "A user with this email already exists"
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.post("/register", registerUser)

/**
 * @swagger
 * /api/user/login:
 *   post:
 *     summary: User login
 *     description: Authenticate a user with email and password
 *     tags: [Authentication]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserLogin'
 *           example:
 *             email: "john.doe@example.com"
 *             password: "securePassword123"
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *             example:
 *               message: "Login successful"
 *               user:
 *                 _id: "64f8a1b2c3d4e5f6789012ab"
 *                 name: "John Doe"
 *                 email: "john.doe@example.com"
 *                 createdAt: "2024-01-15T10:30:00.000Z"
 *                 updatedAt: "2024-01-15T10:30:00.000Z"
 *               token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Invalid credentials"
 *               error: "Email or password is incorrect"
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.post("/login", loginUser)

module.exports = router

module.exports = router