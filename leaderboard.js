'use strict'

const db = require('better-sqlite3')('leaderboard.db');

db.pragma('journal_mode = WAL');

function setupDB(){


    db.exec("CREATE TABLE IF NOT EXISTS leaderboard(username TEXT, language TEXT, problemsCompleted INTEGER);")
}

function addRecord(username, language, problemsCompleted){

   db.exec(`INSERT INTO leaderboard(username, language, problemsCompleted) VALUES('${username}', '${language}', '${problemsCompleted}');`)
}

function readByLanguage(language){
    let search = db.prepare(`SELECT * FROM leaderboard WHERE language = '${language}'`);

    return search.get();
}

function readByUser(username){
    let search = db.prepare(`SELECT * FROM leaderboard WHERE username = '${username}'`);

    return search.get();
}

module.exports = {
    setupDB: setupDB,
    addRecord: addRecord,
    readByLanguage, readByLanguage,
    readByUser, readByUser
}