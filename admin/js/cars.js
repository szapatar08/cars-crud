import {getElement, deleteData, putData, postElement} from "../../js/scripts.js"

/*--------Variables and consts---------------*/
const url = "http://localhost:3000/";
const search = document.querySelector("#search");
const addForm = document.querySelector("#add-form")

//Getting the data from json-server
collectData(document.querySelector("tbody"), url + "cars");

/*-------------Event listeners-----------*/
search.addEventListener("change", function() {
    collectData(document.querySelector("tbody"), url + "cars?q=" + search.value)
    search.value = "";
})

document.addEventListener("click", function(e){
    const id = e.target.dataset.id;
    const url_ = url + "cars/" + id;

    if(Array.from(e.target.classList).includes("delete")){
        deleteData(url_)

    } else if (Array.from(e.target.classList).includes("edit")){
        const editModal = document.querySelector("#edit-modal").classList

        editModal.remove("hidden")
        editDataFunction(id)
        document.querySelector("#edit-submit").addEventListener("click",()=>{
            DataEdit(putData,editModal, url_, "name", "type", "img-label", "litre", "trans", "people", "price", "lastprice")
        })
    } else if(Array.from(e.target.classList).includes("close")){
        document.getElementById(e.target.dataset.modal).classList.add("hidden");

    } else if(e.target.id === "add-btn"){
        document.querySelector("#add-modal").classList.remove("hidden");
    } 
})

addForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    const url_ = url + "cars/";
    DataEdit(postElement,document.querySelector("#add-modal"), url_, "add-name", "add-type", "add-img-label", "add-litre", "add-trans", "add-people", "add-price", "add-lastprice")
})


/*-----------Functions------------*/
async function collectData(html, url_) {
    await getElement(url_)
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
    return cars
}

function editDataFunction(id) {
    const cars = JSON.parse(localStorage.getItem("cars"))
    cars.forEach(cars => {
        if (id === cars.id){
            document.querySelector("#name").value = cars.name;
            document.querySelector("#type").value = cars.type;
            document.querySelector("#img-label").textContent = cars.img;
            document.querySelector("#litre").value = cars.litre;
            document.querySelector("#trans").value = cars.trans;
            document.querySelector("#people").value = cars.people;
            document.querySelector("#price").value = cars.price;
            document.querySelector("#lastprice").value = cars.lastPrice;
        }
    });
}

function DataEdit(jsonFunctionName, editModal, url_, name, type, img, litre, trans, people, price, lastPrice){
    jsonFunctionName(url_, document.querySelector(`#${name}`).value, 
    document.querySelector(`#${type}`).value, 
    document.querySelector(`#${img}`).textContent, 
    document.querySelector(`#${litre}`).value, 
    document.querySelector(`#${trans}`).value, 
    document.querySelector(`#${people}`).value,
    parseFloat(document.querySelector(`#${price}`).value), 
    parseFloat(document.querySelector(`#${lastPrice}`).value))

    editModal.add("hidden")
}