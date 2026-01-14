import {getElement} from "./scripts.js"

const url = "http://localhost:3000/"
const popularCarsSection = document.querySelector("#popular-car");
const recomendationCarsSection = document.querySelector("#recomendation-car");
const search = document.querySelector("#search");

getElement(url + "cars", popularCarsSection)

search.addEventListener("change", function(){
    getElement(url + "popularCars?q=" + search.value, popularCarsSection)
})