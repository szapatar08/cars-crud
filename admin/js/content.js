import {getElement} from "./../../js/scripts.js"

const url = "http://localhost:3000/";
const tBody = document.querySelector("#t-body");
const submitBtn = document.querySelector("#submit");
const search = document.querySelector("#search");
const logedOut = document.querySelector("#loged-out");

async function collectData() {
    const cars = await getElement(url + "cars");
    let items = "";
    for (let car of cars) {
        items =+ `
        
        `
    }
}

submitBtn.addEventListener("click", function(e) {
    e.preventDefault()
})

/*search.addEventListener("change", function(){
    getElementAdmin(url + "cars?q=" + search.value, tBody)
})*/
        
logedOut.addEventListener("click", function() {
    sessionStorage.setItem("logged", "false")
    window.location = "login.html"
})