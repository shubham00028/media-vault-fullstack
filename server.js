import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import postRoutes from './routes/posts.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())
app.use('/api/posts', postRoutes)

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected successfully ✅'))
    .catch((err) => console.error('❌ MongoDB connection error:', err))



app.get('/', (req, res) => {
    res.send('MediaVault API is alive!')
})

app.use((err, req, res, next) => {
    console.error(" ...... CRASH INTERCEPTED .... ")
    console.error("Error Message:", err.message)
    console.error("Full Error:". err)
    res.status(500).json({ error: err.message })
})

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
})