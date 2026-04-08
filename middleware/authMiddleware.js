let jwt = require('jsonwebtoken')
let User = require('../models/User')

let protect = async (req, res, next) => {
    let token = req.headers.authorization

    if (token) {
        let decoded = jwt.verify(token, process.env.JWT_SECRET)
        let user = await User.findById(decoded.id)
        req.user = user
        next()
    } else {
        res.status(401).json({ message: "No token" })
    }
}

module.exports = protect