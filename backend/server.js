
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')

const connectDB = require('./config/db')
const errorMiddleware = require('./middleware/errorMiddleware')

const userRoutes = require('./routes/userRoutes')
const taskRoutes = require('./routes/taskRoutes')

const app = express()

connectDB()

app.use(helmet())
app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Inventory Management Backend is Running!')
})

app.use('/api/users', userRoutes)
app.use('/api/tasks', taskRoutes)

app.use(errorMiddleware)

const PORT = 5000

app.listen(PORT, () => {
  console.log(`Inventory management running at http://localhost:${PORT}`)
})
