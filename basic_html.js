'use strict'
const express = require("express");
const app = express();
const ejs = require("ejs");
const port = 8080;


app.set('view engine', 'ejs');

app.use(express.static("public"))


app.get("/", (req, res) => res.redirect("/home"));

app.get('/home', (req, res) => {
    res.set("Content-Type", "text/html");
    res.status(200)
    res.render("home")
    
})

app.listen(port, () => {
    console.log(`Example running on port ${port}`)
}) 