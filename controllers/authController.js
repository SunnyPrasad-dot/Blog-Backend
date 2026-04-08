let User = require('../models/User')
let bcrypt = require('bcryptjs')
let crypto = require('crypto')
let generateToken = require('../utils/generateToken')
let sendEmail = require('../utils/sendEmail')

let signup = async (req, res) => {
    try {
        let { email, password, role } = req.body

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password required' })
        }

        let existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' })
        }

        let hash = await bcrypt.hash(password, 10)

        let user = await User.create({
            email: email,
            password: hash,
            role: role
        })

        res.status(201).json({
            _id: user._id,
            email: user.email,
            role: user.role
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let login = async (req, res) => {
    try {
        let { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password required' })
        }

        let user = await User.findOne({ email })

        if (user && await bcrypt.compare(password, user.password)) {
            res.json({
                token: generateToken(user._id),
                user: {
                    _id: user._id,
                    email: user.email,
                    role: user.role
                }
            })
        } else {
            res.status(401).json({ message: 'Invalid credentials' })
        }
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let forgotPassword = async (req, res) => {
    try {
        let { email } = req.body

        if (!email) {
            return res.status(400).json({ message: 'Email required' })
        }

        let user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        let token = crypto.randomBytes(32).toString('hex')

        user.resetToken = token
        await user.save()

        let link = `http://localhost:5000/reset/${token}`

        await sendEmail(user.email, "Reset Password", `Click to reset: ${link}`)

        res.json({ message: "Reset email sent" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let resetPassword = async (req, res) => {
    try {
        let { password } = req.body

        if (!password) {
            return res.status(400).json({ message: 'Password required' })
        }

        let user = await User.findOne({ resetToken: req.params.token })

        if (!user) {
            return res.status(404).json({ message: 'Invalid token' })
        }

        let hash = await bcrypt.hash(password, 10)

        user.password = hash
        user.resetToken = undefined
        await user.save()

        res.json({ message: "Password updated successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { signup, login, forgotPassword, resetPassword }
