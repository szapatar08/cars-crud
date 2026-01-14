//Functions

//Get elements for landing
export async function getElement(url, htmlInnerElement) {
    let items = "";
  try {
    const res = await fetch(url);
    const users = await res.json();
    let user = "";
    for (user of users) {
        items += `<article class="bg-white p-8 rounded-2xl hover:shadow-lg">
                        <div class="flex justify-between items-center">
                            <h2 class="font-bold text-xl">${user.name} <span class="block text-gray-500 font-bold">${user.type}</span></h2>
                            <svg class="stroke-gray-500 w-1/10 hover:fill-red-500 hover:stroke-none lg:w-8/100" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M12 6.00019C10.2006 3.90317 7.19377 3.2551 4.93923 5.17534C2.68468 7.09558 2.36727 10.3061 4.13778 12.5772C5.60984 14.4654 10.0648 18.4479 11.5249 19.7369C11.6882 19.8811 11.7699 19.9532 11.8652 19.9815C11.9483 20.0062 12.0393 20.0062 12.1225 19.9815C12.2178 19.9532 12.2994 19.8811 12.4628 19.7369C13.9229 18.4479 18.3778 14.4654 19.8499 12.5772C21.6204 10.3061 21.3417 7.07538 19.0484 5.17534C16.7551 3.2753 13.7994 3.90317 12 6.00019Z" stroke-width="0.984" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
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
                            <p class="font-bold">${user.price}/<span class="text-gray-500">day</span><span class="block  text-gray-500 line-through">${user.lastPrice}</span></p>
                            <a href="#" class="inline-block bg-blue-700 text-white py-2 px-4 rounded-lg hover:bg-blue-900">Rental Now</a>
                        </div>
                    </article>`;
    }
    htmlInnerElement.innerHTML = items;
  } catch (error) {
    console.error('Error en GET:', error);
  }
}

//Get elements for admin
export async function getElementAdmin(url, htmlInnerElement) {
    let items = "";
    console.log(url, htmlInnerElement)
  try {
    const res = await fetch(url);
    const users = await res.json();
    let user = "";
    for (user of users) {
        items += `
            <tr>
                <td class="text-center border border-black py-2">${user.name}</td>
                <td class="text-center border border-black py-2">${user.type}</td>
                <td class="text-center border border-black py-2">${user.img}</td>
                <td class="text-center border border-black py-2">${user.litre}L</td>
                <td class="text-center border border-black py-2">${user.trans}</td>
                <td class="text-center border border-black py-2">${user.people}</td>
                <td class="text-center border border-black py-2">${user.price}</td>
                <td class="text-center border border-black py-2">${user.lastPrice}</td>
            </tr>
        `;
    }
    htmlInnerElement.innerHTML = items;
  } catch (error) {
    console.error('Error en GET:', error);
  }
}


//Post Elements
export async function postElement(url, newName, newType, newImg, newLitre, newTrans, newPeople, newPrice, newLastPrice) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name:newName,
        type:newType,
        img: newImg,
        litre:newLitre,
        trans:newTrans,
        people:newPeople,
        price:newPrice,
        lastPrice:newLastPrice
      })
    });
    const data = await res.json();
  } catch (error) {
    console.error('Error en POST:', error);
  }
}

//Delete Elements
export async function deleteData(url) {
    try {
    await fetch(url, {
      method: 'DELETE'
    });
  } catch (error) {
    console.error('Error en DELETE:', error);
  }
}

//Update Elements
export async function putData(url, newName, newType, newImg, newLitre, newTrans, newPeople, newPrice, newLastPrice) {
  try {
    const res = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name:newName,
        type:newType,
        img: newImg,
        litre:newLitre,
        trans:newTrans,
        people:newPeople,
        price:newPrice,
        lastPrice:newLastPrice
      })
    });

    const data = await res.json();
  } catch (error) {
    console.error('Error en PUT:', error);
  }
}