'use strict'

const logoutButton = document.getElementById("logout")
const rootURL = window.location.origin

let logOut = async () =>{
    
    await fetch(rootURL + "/logout", {method: 'POST'})

    window.location.href = rootURL;
    
}

if (logoutButton){
    logoutButton.addEventListener("click", logOut);
}