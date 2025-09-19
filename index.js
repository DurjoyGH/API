require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const userRoutes = require('./routes/userRoutes')
const footballRoutes = require('./routes/footballRoutes')
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const { swaggerConfig, swaggerUIOptions } = require('./config/swaggerConfig');

const app = express()

// Middleware
app.use(express.json());

// Database connection
connectDB()

// Swagger documentation setup
const swaggerSpec = swaggerJsdoc(swaggerConfig);

// Swagger UI middleware with custom options
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUIOptions));

// Routes
app.use("/api/user", userRoutes)
app.use("/api/football", footballRoutes)

app.get("/", (req, res) => {
    res.send("API is Running!")
})

const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})