import {getElement} from "./../../js/scripts.js"

const url = "http://localhost:3000/";
const tBody = document.querySelector("#t-body");
const submitBtn = document.querySelector("#submit");
const search = document.querySelector("#search");
const logedOut = document.querySelector("#loged-out");
const barMenuBtn = document.querySelector("#bar-menu");

collectData(url + "cars")

barMenuBtn.addEventListener("click", function() {
    document.querySelector("#aside-bar-menu").classList.toggle("hidden");
})

submitBtn.addEventListener("click", function(e) {
    e.preventDefault()
})

search.addEventListener("change", function(){
    collectData(url + "cars?q=" + search.value)
})
        
logedOut.addEventListener("click", function() {
    sessionStorage.setItem("logged", "false")
    window.location = "login.html"
})

async function collectData(url_) {
    const cars = await getElement(url_);
    let items = "";
    for (let car of cars) {
        items += `
            <tr>
                <td class="text-center border border-black py-2">${car.name}</td>
                <td class="text-center border border-black py-2">${car.type}</td>
                <td class="text-center border border-black py-2">${car.img}</td>
                <td class="text-center border border-black py-2">${car.litre}L</td>
                <td class="text-center border border-black py-2">${car.trans}</td>
                <td class="text-center border border-black py-2">${car.people}</td>
                <td class="text-center border border-black py-2">${car.price}</td>
                <td class="text-center border border-black py-2">${car.lastPrice}</td>
            </tr>
        `
    }
    tBody.innerHTML = items
}