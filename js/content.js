import {getElement} from "./scripts.js"

const url = "http://localhost:3000/"
const popularCarsSection = document.querySelector("#popular-car");
const search = document.querySelector("#search");

collectData(popularCarsSection,url + "cars")

search.addEventListener("change", function() {
    collectData(popularCarsSection, url + "cars?q=" + search.value)
    search.value = "";
})

document.addEventListener("click", (e) => {
    let like = "false"
    if(Array.from(e.target.classList).includes("like")){
        if(e.target.dataset.like === "false"){
            like = "true";
        }
        (async ()=>{
            try {
                const res = await fetch(url + "cars/" + e.target.dataset.id, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    isLike: like
                })
                });

                const data = await res.json();
            } catch (error) {
                console.error('Error en PUT:', error);
            }
        })()
    }
})

async function collectData(html,url_) {
    await getElement(url_);
    const cars = JSON.parse(localStorage.getItem("cars"));
    let items = "";
    let color = "";
    for (let user of cars) {
        if(user.isLike === "false"){
            color = "text-gray-500";
        } else {
            color = "text-red-500";
        }
        items += `
                    <article class="bg-white p-8 rounded-2xl hover:shadow-lg">
                        <div class="flex justify-between items-center">
                            <h2 class="font-bold text-xl">${user.name} <span class="block text-gray-500 font-bold">${user.type}</span></h2>
                            <i class="like fa-solid fa-heart ${color} w-1/10 cursor-pointer lg:w-8/100" data-id="${user.id}" data-like="${user.isLike}"></i>
                        </div>

                        <div class="flex justify-between my-8">
                            <img src="imgs/${user.img}" alt="Car banner 1" class="w-6/10 mt-8">
                            <div class="flex flex-col justify-around text-gray-500">
                                <p>${user.litre}L</p>
                                <p>${user.trans}</p>
                                <p>${user.people} People</p>
                            </div>
                        </div>

                        <div class="flex justify-between items-center">
                            <p class="font-bold">$${user.price}/<span class="text-gray-500">day</span><span class="block  text-gray-500 line-through">${user.lastPrice}</span></p>
                            <a href="#" class="inline-block bg-blue-700 text-white py-2 px-4 rounded-lg hover:bg-blue-900">Rental Now</a>
                        </div>
                    </article>
        `
    }
    html.innerHTML = items
}