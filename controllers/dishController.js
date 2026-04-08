let Dish = require('../models/Disk')

let createDish = async (req, res) => {
    try {
        let { name, price } = req.body
        if (!name || !price || price < 0) {
            return res.status(400).json({ message: 'Valid name and price required' })
        }
        let dish = await Dish.create(req.body)
        res.status(201).json(dish)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let getDishes = async (req, res) => {
    try {
        let dishes = await Dish.find()
        res.json(dishes)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let updateDish = async (req, res) => {
    try {
        if (!req.params.id) {
            return res.status(400).json({ message: 'Dish ID required' })
        }
        let dish = await Dish.findById(req.params.id)
        if (!dish) {
            return res.status(404).json({ message: 'Dish not found' })
        }
        let updatedDish = await Dish.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.json(updatedDish)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

let deleteDish = async (req, res) => {
    try {
        if (!req.params.id) {
            return res.status(400).json({ message: 'Dish ID required' })
        }
        let dish = await Dish.findById(req.params.id)
        if (!dish) {
            return res.status(404).json({ message: 'Dish not found' })
        }
        await Dish.findByIdAndDelete(req.params.id)
        res.json({ message: "Dish deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { createDish, getDishes, updateDish, deleteDish }
