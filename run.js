"use strict"

const http = require("http");

const host = "localhost";
const port = "8080";

const requestListener = function(req, res){
    res.write(200);
    res.end("My First Server!")
}

const server = http.createServer(requestListener);
server.listen(port, host, () => {
    console.log("Server is running.")
    console.log(`Host: ${host}, Port: ${port}`);
    
})