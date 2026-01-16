//Functions
//Get elements for landing
export async function getElement(url) {
    let items = [];
  try {
    const res = await fetch(url);
    const data = await res.json();
    localStorage.setItem("cars", JSON.stringify(data))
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
        img:newImg,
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