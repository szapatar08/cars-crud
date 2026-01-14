import {getElementAdmin} from "./../../js/scripts.js"

const url = "http://localhost:3000/";
const tBody = document.querySelector("#t-body");
const submitBtn = document.querySelector("#submit");
const search = document.querySelector("#search");

getElementAdmin(url + "cars", tBody)

submitBtn.addEventListener("click", function(e) {
    e.preventDefault()
})

search.addEventListener("change", function(){
    getElementAdmin(url + "cars?q=" + search.value, tBody)
})