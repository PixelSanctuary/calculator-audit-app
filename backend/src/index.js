import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { auditRoutes } from './routes/audit.js'

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  credentials: true
}))
app.use(express.json())

// Routes
app.use('/api/audit', auditRoutes)

// Test endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  })
})

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/calculator-audit'

const connectToMongoDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log('Connected to MongoDB')
  } catch (error) {
    console.error('MongoDB connection error:', error)
    // Retry connection after 5 seconds
    setTimeout(connectToMongoDB, 5000)
  }
}

// Handle connection errors after initial connection
mongoose.connection.on('error', (err) => {
  console.error('MongoDB error after connection:', err)
  if (err.name === 'MongoNetworkError') {
    setTimeout(connectToMongoDB, 5000)
  }
})

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected. Attempting to reconnect...')
  setTimeout(connectToMongoDB, 5000)
})

// Initial connection
connectToMongoDB()

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
