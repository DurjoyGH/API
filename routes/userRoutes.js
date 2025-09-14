const express = require('express')
const { registerUser, loginUser } = require('../controllers/userController')
const User = require('../models/user')

const router = express.Router()

router.get("/all", async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});


router.post("/register", registerUser)

router.post("/login", loginUser)

module.exports = router