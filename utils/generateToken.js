let jwt = require('jsonwebtoken')

let generateToken = (id) => {
    return jwt.sign({ id: id }, process.env.JWT_SECRET, { expiresIn: "7d" })
}

module.exports = generateToken