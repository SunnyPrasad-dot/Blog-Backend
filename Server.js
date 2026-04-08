require('dotenv').config()

let express = require('express')
let connectDB = require('./config/db')

let app = express()

connectDB()

app.use(express.json())

app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/dish', require('./routes/dishRoutes'))
app.use('/api/order', require('./routes/orderRoutes'))

app.listen(5000, () => {
    console.log("Server running")
})