require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const userRoutes = require('./routes/userRoutes')

const app = express()

app.use(express.json());

connectDB()

app.use("/api/user", userRoutes)

app.get("/", (req, res) => {
    res.send("API is Running!")
})

const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})