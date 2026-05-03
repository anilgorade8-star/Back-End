const express = require('express');
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`port ${port}`)
})

app.get("/", (req, res) => {
    let fruits =
        `<h1>page</h1>
   <ul>
   <li>fruit</li>
   <li>color</li>
    </ul>`

    res.send(fruits)
})


app.get("/:username/:password", (req, res) => {
    let { username, password } = req.params
    res.send(`Hi how are you ${username} ,${password}`)
})

app.get("/search", (req, res) => {
    let { q } = req.query
    res.send(`This are the search result ${q}`)
})
