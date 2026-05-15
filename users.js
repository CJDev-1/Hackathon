'use strict'

const db = require('better-sqlite3')('users.db');

db.pragma('journal_mode = WAL');

function setupDB(){


    db.exec("CREATE TABLE IF NOT EXISTS users(username TEXT PRIMARY KEY, userEmail TEXT NOT NULL, password BLOB NOT NULL);")
}

function addUser(username, userEmail, password){

   db.exec(`INSERT INTO users(username, userEmail, password) VALUES('${username}', '${userEmail}', '${password}');`)
}

function readUser(username){
    const userSearch = db.prepare(`SELECT * FROM users WHERE username = '${username}'`);

    return userSearch.get();
}

function authenticateUser(username, password, done){
    let user = readUser(username);

    if(!user || user.password != password){
        return done(null, false);
    }
    return done(null, user);
}

module.exports = {
    setupDB: setupDB,
    addUser: addUser,
    readUser, readUser,
    authenticateUser, authenticateUser
}