import {getElement} from "../../js/scripts.js"

const url = "http://localhost:3000/";
const barMenuBtn = document.querySelector("#bar-menu");
const tableBody = document.querySelector("tbody");

collectData(url + "cars", tableBody)

barMenuBtn.addEventListener("click", function() {
    document.querySelector("#aside-bar-menu").classList.toggle("hidden");
})

async function collectData(url_, html) {
    const cars = await getElement(url_);
    let items = "";
    for (let car of cars) {
        items += `
            <tr>
                <td class="text-center border border-gray-500 py-2">${car.name}</td>
                <td class="text-center border border-gray-500 py-2">${car.type}</td>
                <td class="text-center border border-gray-500 py-2">${car.img}</td>
                <td class="text-center border border-gray-500 py-2">${car.litre}L</td>
                <td class="text-center border border-gray-500 py-2">${car.trans}</td>
                <td class="text-center border border-gray-500 py-2">${car.people}</td>
                <td class="text-center border border-gray-500 py-2">${car.price}</td>
                <td class="text-center border border-gray-500 py-2">${car.lastPrice}</td>
            </tr>
        `
    }
    html.innerHTML = items
}