import {getElement} from "./scripts.js"

const url = "http://localhost:3000/"
const popularCarsSection = document.querySelector("#popular-car");
const recomendationCarsSection = document.querySelector("#recomendation-car");
const search = document.querySelector("#search");

getElement(url + "popularCars", popularCarsSection)
getElement(url + "recomendationCars", recomendationCarsSection)

search.addEventListener("change", function(){
    getElement(url + "popularCars?q=" + search.value, popularCarsSection)
    getElement(url + "recomendationCars?q=" + search.value, recomendationCarsSection)
})