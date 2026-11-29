
const express = require('express')
const cors = require('cors')

const app = express()

// Allow requests from the React frontend
app.use(cors({
  origin: 'http://localhost:5173'
}))

// Read JSON data from requests
app.use(express.json())

// Test API route
app.get('/', (req, res) => {
  res.send('Inventory Management Backend is Running!')
})

// Health check API
app.get('/api/health', (req, res) => {
  res.json({
    message: 'Inventory Backend API is Working!',
    status: 'Success'
  })
})

const PORT = 5000

app.listen(PORT, () => {
  console.log(`Inventory Backend running at http://localhost:${PORT}`)
})