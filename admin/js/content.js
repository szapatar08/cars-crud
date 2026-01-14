import {getElementAdmin} from "./../../js/scripts.js"

const url = "http://localhost:3000/";
const tBody = document.querySelector("#t-body");
const submitBtn = document.querySelector("#submit");

getElementAdmin(url + "popularCars", tBody)

submitBtn.addEventListener("click", function(e) {
    e.preventDefault()
})