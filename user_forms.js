'use strict'

const express = require("express");
const formidable = require("formidable")
const ejs = require("ejs");
const userDB = require("./users.js")
const app = express();
const port = 8080;


app.set('view engine', 'ejs');

app.use(express.static("public"));

userDB.setupDB();

app.get("/", (req, res) => res.redirect("/home"));

let views = ["home", "login", "signup"];

for(let i = 0; i < views.length; i++){

    app.get(`/${views[i]}`, (req, res) => {
        res.set("Content-Type", "text/html");
        res.status(200);
        res.render(views[i]);
    });
}
app.post("/registration/signup", async (req, res) => {

    const form = new formidable.IncomingForm();
    console.log("running!")
    
     await form.parse(req, (err, fields) => {
        console.log("running2!")
        console.log(err)
        

        console.log('Fields:', fields);
    
    });

    res.status(200);
    res.redirect("/signup")
});

app.listen(port, () => {
    console.log(`Example running on port ${port}`);
});