const express = require("express");
const path = require("path");
const instadata = require("./data.json");

const app = express();
const port = 8080;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.render("home.ejs", { name: "Anil" })
})

app.get("/id/:username", (req, res) => {
    let { username } = req.params;
    const user = instadata.users.find(u => u.username === username);
    
    if (!user) {
        return res.status(404).send("User not found");
    }
    
    res.render("insta.ejs", { data: user })
})

// Dic
app.get('/dic', (req, res) => {
    let num = Math.floor(Math.random() * 6) + 1;
    res.render("rolldic.ejs", { rolldic: num })
})

app.get("/about", (req, res) => {
    res.send("about")
})

app.listen(port, () => {
    console.log(`listen port :`, port)
})



