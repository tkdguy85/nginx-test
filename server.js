const express = require('express') // Import express module
const path = require('path') // Import path module
const app = express() // Create express app
const port = 3000 // Set port # to listen on


const duplicateApp = process.env.APP_NAME

app.use('/images', express.static(path.join(__dirname, 'images'))) // Serve static images

app.use('/', (req, res) => { 
  res.sendFile(path.join(__dirname, 'index.html')) // Serve index.html file
  console.log(`Request served by node app: ${duplicateApp}`) // Updating log to show which app is serving the request
})

app.listen(port, () => {
  console.log(`${duplicateApp} app listening on port ${port}`) // Log server startup
})
