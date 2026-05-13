'use strict'

const express = require("express");
const formidable = require("formidable")
const passportLocal = require("passport-local");
const passport = require("passport");
const session = require('express-session')

const ejs = require("ejs");
const userDB = require("./users.js");

const app = express();
const port = 8080;


app.set('view engine', 'ejs');

app.use(express.static("public"));

app.use(session({
    secret: "secret",
    resave: false,
    saveUninitialized: true
}));

app.use(passport.initialize())

app.use(passport.session());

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

app.post("/login", async(req, res) => {
    await passport.authenticate('local', {successRedirect: "/home", failureRedirect: "/login"})
})


app.post("/signup", async (req, res) => {

    let redirect = "/login"

    const form = new formidable.IncomingForm();
    
     await form.parse(req, (err, fields) => {
        try {

            userDB.addUser(fields["username"], fields["email"], fields["pass"]);

            

        } catch (error) {
            if (error.code = "SQLITE_CONSTRAINT_PRIMARYKEY"){
                console.log("username already exists.");
                redirect = "/signup";
                return;
            }
        }

        if (err){
            console.log(err)
            return;
        }

        console.log("authenticating!");
    
    });
    

    res.status(200);
    res.redirect(redirect)
});

app.listen(port, () => {
    console.log(`Example running on port ${port}`);
});