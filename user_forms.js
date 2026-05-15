'use strict'

const express = require("express");
const bodyParser = require('body-parser');
const passport = require("passport");
const passportLocal = require("passport-local");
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

app.use(bodyParser.urlencoded())

app.use(passport.initialize())

app.use(passport.session());

passport.use(new passportLocal.Strategy(userDB.authenticateUser));

passport.serializeUser((user, done) =>{
    done(null, user);
});

passport.deserializeUser((user, done) =>{
    done(null, user);
});


userDB.setupDB();

app.get("/", (req, res) => res.redirect("/home"));

let views = ["home", "login", "signup", "leaderboard", "compete"];

for(let i = 0; i < views.length; i++){
    app.get(`/${views[i]}`, (req, res) => {
        res.set("Content-Type", "text/html");
        res.status(200);
        res.render(views[i], {user: req.user});
    });
}

app.post("/login", passport.authenticate('local', {successRedirect: '/home', failureRedirect: '/login'}));




app.post("/logout", (req, res, done) => {
    req.logout((err) => {
        if (err){
            console.log(err);
            done(err);
            return;
        }
        res.redirect("/home")
    });
})


app.post("/signup", async (req, res) => {

    let redirect = "/login"

    try{
            userDB.addUser(req.body.username, req.body.email, req.body.password);
            

        } 
    catch (error) {
        if (error.code = "SQLITE_CONSTRAINT_PRIMARYKEY"){
            console.log(`${req.body.username} already exists.`);
            redirect = "/signup";
            return;
            }
        }
    
    res.status(200);
    res.redirect(redirect)
});

app.listen(port, () => {
    console.log(`Example running on port ${port}`);
});