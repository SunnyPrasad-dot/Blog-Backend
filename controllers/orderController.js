let Order = require('../models/Order')
let User = require('../models/User')
let Dish = require('../models/Disk')
let sendEmail = require('../utils/sendEmail')

let createOrder = async (req, res) => {
    try {
        let { dish } = req.body

        if (!req.user || !dish) {
            return res.status(400).json({ message: 'User auth and dish ID required' })
        }

        // Verify dish exists
        let validDish = await Dish.findById(dish)
        if (!validDish) {
            return res.status(404).json({ message: 'Dish not found' })
        }

        let chefs = await User.find({ role: "chef" })
        if (chefs.length === 0) {
            return res.status(400).json({ message: 'No chefs available' })
        }

        let randomChef = chefs[Math.floor(Math.random() * chefs.length)]

        let order = await Order.create({
            user: req.user._id,
            dish: dish,
            chef: randomChef._id
        })

        res.status(201).json(order)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let updateStatus = async (req, res) => {
    try {
        let { status } = req.body

        if (!req.params.id || !status) {
            return res.status(400).json({ message: 'Order ID and status required' })
        }

        let order = await Order.findById(req.params.id).populate("user dish chef")

        if (!order) {
            return res.status(404).json({ message: 'Order not found' })
        }

        // Auth check: order owner, assigned chef, or admin
        let isAuthorized = order.user._id.toString() === req.user._id.toString() || 
                          order.chef._id.toString() === req.user._id.toString() || 
                          req.user.role === 'admin'

        if (!isAuthorized) {
            return res.status(403).json({ message: 'Not authorized' })
        }

        order.status = status
        await order.save()

        if (status === "Delivered") {
            await sendEmail(order.user.email, "Order Delivered", `Your order ${order._id} has been delivered!`)
        }

        res.json(order)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { createOrder, updateStatus }