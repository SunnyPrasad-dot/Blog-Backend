let express = require('express')
let router = express.Router()
let { signup, login, forgotPassword, resetPassword } = require('../controllers/authController')

router.post('/signup', signup)
router.post('/login', login)
router.post('/forgot', forgotPassword)
router.post('/reset/:token', resetPassword)

module.exports = router