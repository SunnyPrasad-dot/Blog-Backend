let express = require('express')
let router = express.Router()
let { createOrder, updateStatus } = require('../controllers/orderController')
let protect = require('../middleware/authMiddleware')
let roleCheck = require('../middleware/roleMiddleware')

router.post('/', protect, createOrder)
router.put('/:id', protect, roleCheck("chef"), updateStatus)

module.exports = router