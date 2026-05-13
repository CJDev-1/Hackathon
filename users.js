'use strict'

const passport = require("passport-local");
const db = require('better-sqlite3')('users.db');


db.pragma('journal_mode = WAL');

// introduce check for if table exists later

function setupDB(){

    db.exec("CREATE TABLE [NOT EXISTS] users(userID INTEGER PRIMARY KEY, username TEXT NOT NULL, userEmail TEXT NOT NULL, password BLOB NOT NULL);")
}


function addUser(username, userEmail, password){

   db.exec(`INSERT INTO users(username, userEmail, password) VALUES(${username}, ${userEmail}, ${password})`);
}



module.exports = {
    setupDB: () => setupDB,
    addUser: addUser
}