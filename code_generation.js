'use strict'

const ollama = require("ollama")
const AI = new ollama.Ollama();

let prompt = async (message, destination) =>{
    destination = await AI.chat({
        model : 'qwen3.6',
        messages: [{role: "user", content: message}],
        stream: true
    })

};

let response;

prompt("Generate Javascript code for iterating over a list with syntax errors in it.", response);

console.log(response.message.content)