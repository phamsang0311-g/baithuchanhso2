const express = require('express')
const path = require('path')

const app = express()
const port = 4000

// Static folder
app.use(express.static(path.join(__dirname, 'public')))

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'))
})

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/about.html'))
})

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/contact.html'))
})

app.get('/post', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/post.html'))
})

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})