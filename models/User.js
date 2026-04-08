let mongoose = require('mongoose')

let userSchema = new mongoose.Schema({
    email: String,
    password: String,
    role: {
        type: String,
        default: "user"
    },
    resetToken: String
})

module.exports = mongoose.model("User", userSchema)