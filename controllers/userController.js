const User = require('../models/user')
const bcrypt = require('bcrypt')

async function hashPassord(password) {
    const saltRounds = 10
    return await bcrypt.hash(password, saltRounds)
}

exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(400).json({ message: "User already exists!" })
        }

        const newPassword = await hashPassord(password)

        const newUser = new User({
            name,
            email,
            password: newPassword
        })

        await newUser.save()

        return res.status(201).json({ message: "User registered successfully!" })

    } catch(err) {
        console.error(err)

        return res.status(500).json({ message: "Internal Server Error!" })
    }

}