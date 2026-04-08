let express = require('express')
let router = express.Router()
let { createDish, getDishes, updateDish, deleteDish } = require('../controllers/dishController')
let protect = require('../middleware/authMiddleware')
let roleCheck = require('../middleware/roleMiddleware')

router.post('/', protect, roleCheck("admin"), createDish)
router.get('/', protect, getDishes)
router.put('/:id', protect, roleCheck("admin"), updateDish)
router.delete('/:id', protect, roleCheck("admin"), deleteDish)

module.exports = router