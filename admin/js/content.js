import {getElementAdmin} from "./../../js/scripts.js"

const url = "http://localhost:3000/";
const tBody = document.querySelector("#t-body");

getElementAdmin(url + "popularCars", tBody)