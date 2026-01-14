import {getElementAdmin} from "./../../js/scripts.js"

const url = "http://localhost:3000/";
const tBody = document.querySelector("#t-body");
const submitBtn = document.querySelector("#submit");
const search = document.querySelector("#search");
const logedOut = document.querySelector("#loged-out");

getElementAdmin(url + "cars", tBody)

submitBtn.addEventListener("click", function(e) {
    e.preventDefault()
})

search.addEventListener("change", function(){
    getElementAdmin(url + "cars?q=" + search.value, tBody)
})
        
logedOut.addEventListener("click", function() {
    sessionStorage.setItem("logged", "false")
    window.location = "login.html"
})