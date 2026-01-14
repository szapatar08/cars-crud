import {getElement, getElementAdmin} from "./scripts.js"

const url = "http://localhost:3000/"
const popularCarsSection = document.querySelector("#popular-car");
const search = document.querySelector("#search");

getElement(url + "cars", popularCarsSection)

search.addEventListener("change", function(){
    getElement(url + "cars?q=" + search.value, popularCarsSection)
})