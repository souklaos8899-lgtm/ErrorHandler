require('dotenv').config()

const express = require('express')
const ConnectDB = require('./src/config/db')
const TodoRoutes = require('./src/routes/todoRoutes')
const errorHandler = require('./src/middleware/errorHandler')

ConnectDB()

const app = express()   
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use('/api/todos', TodoRoutes)

app.use((req, res, next) => {
  const error = new Error(`ไม่พบ route: ${req.originalUrl}`)
  error.statusCode = 404
  next(error)
})

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`✅ Server รันที่ http://localhost:${PORT}`)
})
