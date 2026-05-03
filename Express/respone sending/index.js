const express = require('express');
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`port ${port}`)
})

app.use((req, res) => {
    res.send("<h1>HI MY NMAE IS ANIL<h1>")


})