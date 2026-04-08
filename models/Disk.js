let mongoose = require('mongoose')

let dishSchema = new mongoose.Schema({
    name: String,
    price: Number
})

module.exports = mongoose.model("Dish", dishSchema)