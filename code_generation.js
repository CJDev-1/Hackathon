'use strict'

let prompt = async (prompt) =>{
    
    const response = await fetch("http://localhost:11434/api/generate", 
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                model: "qwen3.6",
                messages: prompt,
                stream: false
            })
        }
    )
    const message = await response.json();


    console.log(message.message.content)

    }


prompt("what is blue")


