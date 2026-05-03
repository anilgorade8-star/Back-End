const express = require('express');
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`app listing on port ${port}`)
})
