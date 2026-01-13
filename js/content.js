import {getElement} from "./scripts.js"

const url = "http://localhost:3000/"
const popularCarsSection = document.querySelector("#popular-car");
const recomendationCarsSection = document.querySelector("#recomendation-car");

getElement(url + "popularCars", popularCarsSection)
getElement(url + "recomendationCars", recomendationCarsSection)