const express = require('express')

const app = express()

app.get('/welcome/:username', (req, res) => {
    let username = req.params.username
    let role = req.query.role
    res.send(`<h1>Welocome ${username} your role is ${role}</h1>`)
})

app.listen(3000, () => {
    console.log('Server is running')
})