import {getElement, deleteData, putData} from "../../js/scripts.js"

/*--------Variables and consts---------------*/
const url = "http://localhost:3000/";
const tableBody = document.querySelector("tbody");
const search = document.querySelector("#search");

//Getting the data from json-server
collectData(url + "cars", tableBody)

/*-------------Event listeners-----------*/
search.addEventListener("change", function() {
    collectData(url + "cars?q=" + search.value, tableBody)
    search.value = "";
})

tableBody.addEventListener("click", deleteCar)

tableBody.addEventListener("click", editCar)

/*-----------Functions------------*/
function deleteCar(e) {
    deleteData(url + "cars/" + getId(e, "delete"))
}

function editCar(e) {
    putData(url + "cars/" + getId(e, "edit"))
}

function getId(e, clas){
    const element = e.composedPath()[0];
    if(Array.from(element.classList).includes(clas)){
       return (element.parentElement).parentElement.getAttribute("id")
    }
}

async function collectData(url_, html) {
    const cars = await getElement(url_);
    let items = "";
    for (let car of cars) {
        items += `
            <tr id="${car.id}">
                <td class="text-center border border-gray-500 py-2">${car.name}</td>
                <td class="text-center border border-gray-500 py-2">${car.type}</td>
                <td class="text-center border border-gray-500 py-2">${car.img}</td>
                <td class="text-center border border-gray-500 py-2">${car.litre}L</td>
                <td class="text-center border border-gray-500 py-2">${car.trans}</td>
                <td class="text-center border border-gray-500 py-2">${car.people}</td>
                <td class="text-center border border-gray-500 py-2">${car.price}</td>
                <td class="text-center border border-gray-500 py-2">${car.lastPrice}</td>
                <td class="text-center border border-gray-500 py-2">
                    <button class="delete border border-black px-2 bg-red-400 text-gray-200 cursor-pointer mr-2">Delete</button>
                    <button class="edit border px-2 bg-yellow-400 text-black cursor-pointer">Edit</button>
                </td>
            </tr>
        `
    }
    html.innerHTML = items
}