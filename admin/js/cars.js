import {getElement, deleteData, putData} from "../../js/scripts.js"

/*--------Variables and consts---------------*/
const url = "http://localhost:3000/";
const tableBody = document.querySelector("tbody");
const search = document.querySelector("#search");
const addBtn = document.querySelector("#add-btn");

//Getting the data from json-server
collectData(tableBody)

/*-------------Event listeners-----------*/
search.addEventListener("change", function() {
    collectData(url + "cars?q=" + search.value, tableBody)
    search.value = "";
})

tableBody.addEventListener("click", function(e){
    if(Array.from(e.target.classList).includes("delete")){
        deleteData(url + "cars/" + e.target.dataset.id)
    }
})
//--Edit--
tableBody.addEventListener("click", function(e) {
    const element = e.composedPath()[0];
    if(Array.from(element.classList).includes("edit")){
        const url_ = url + "cars/" + (element.parentElement).parentElement.getAttribute("id");

        document.querySelector("#edit-modal").classList.remove("hidden")

        editDataFunction(url_,  document.querySelector("#name"), 
                                document.querySelector("#type"), 
                                document.querySelector("#img-label"), 
                                document.querySelector("#litre"), 
                                document.querySelector("#trans"), 
                                document.querySelector("#people"),
                                document.querySelector("#price"), 
                                document.querySelector("#lastprice"))

        document.querySelector("#edit-submit").addEventListener("click", function(){
            putData(url_, document.querySelector("#name").value, 
                        document.querySelector("#type").value, 
                        document.querySelector("#img-label").textContent, 
                        document.querySelector("#litre").value, 
                        document.querySelector("#trans").value, 
                        document.querySelector("#people").value,
                        document.querySelector("#price").value, 
                        document.querySelector("#lastprice").value)
            document.querySelector("#edit-modal").classList.add("hidden")
        })
    }
})

//Close modal
document.querySelector("#close-edit-modal").addEventListener("click", function(){
    document.querySelector("#edit-modal").classList.add("hidden");
})

//--Add--
addBtn.addEventListener("click", function() {
    document.querySelector("#add-modal").classList.remove("hidden");
})

//Close modal
document.querySelector("#close-add-modal").addEventListener("click", function(){
    document.querySelector("#add-modal").classList.add("hidden");
})

/*-----------Functions------------*/
async function collectData(html) {
    await getElement(url + "cars")
    const cars = JSON.parse(localStorage.getItem("cars"));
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
                <td class="text-center border border-gray-500 py-2">$${car.price}</td>
                <td class="text-center border border-gray-500 py-2">$${car.lastPrice}</td>
                <td class="text-center border border-gray-500 py-2">
                    <button class="delete border border-black px-2 bg-red-400 text-gray-200 cursor-pointer mr-2" data-id="${car.id}">Delete</button>
                </td>
                <td class="text-center border border-gray-500 py-2">
                    <button type="button" class="edit border px-2 bg-yellow-400 text-black cursor-pointer" data-id="${car.id}">Edit</button>
                </td>
            </tr>
        `
    }
    html.innerHTML = items
}

async function editDataFunction(url_, name, type, img, litre, trans, people, price, lastPrice) {
    const cars = await getElement(url_);
    name.value = cars.name;
    type.value = cars.type;
    img.textContent = cars.img;
    litre.value = cars.litre;
    trans.value = cars.trans;
    people.value = cars.people;
    price.value = cars.price;
    lastPrice.value = cars.lastPrice;
}