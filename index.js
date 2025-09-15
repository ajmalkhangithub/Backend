const express = require('express')
require('dotenv').config()
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/facebook', (req, res) => {
  res.send("Hi Facebook I am here")
})

const PORT = process.env.PORT || 3000  // default port in case .env not found
app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`)
})
