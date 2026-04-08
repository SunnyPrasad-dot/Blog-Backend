let mongoose = require('mongoose')

let orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    dish: { type: mongoose.Schema.Types.ObjectId, ref: "Dish" },
    chef: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: {
        type: String,
        default: "Order Received"
    }
})

module.exports = mongoose.model("Order", orderSchema)