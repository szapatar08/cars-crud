import { v2 as cloudinary } from 'cloudinary';
import { Cloudinary } from "@cloudinary/url-gen";
//Functions
//Get elements for landing
export async function getElement(url) {
    let items = [];
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data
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

export async function uploadImage(img, id) {

    // Configuration
    cloudinary.config({ 
        cloud_name: 'decwr5rs2', 
        api_key: '491451651114351', 
        api_secret: 'kIBWvXCqUot7jbFN50OIrYGd3ng' // Click 'View API Keys' above to copy your API secret
    });
    
    // Upload an image
     const uploadResult = await cloudinary.uploader
       .upload(
           img, {
               public_id: id,
           }
       )
       .catch((error) => {
           console.log(error);
       });
    
    console.log(uploadResult);
    
    // Optimize delivery by resizing and applying auto-format and auto-quality
    const optimizeUrl = cloudinary.url('shoes', {
        fetch_format: 'auto',
        quality: 'auto'
    });
    
    console.log(optimizeUrl);
    
    // Transform the image: auto-crop to square aspect_ratio
    const autoCropUrl = cloudinary.url('shoes', {
        crop: 'auto',
        gravity: 'auto',
        width: 500,
        height: 500,
    });
    
    console.log(autoCropUrl);    
};

export function getCloudinaryImage(publicId) {
  const cld = new Cloudinary({
    cloud: {
      cloudName: "decwr5rs2"
    }
  });
  
  const myImage = cld.image(publicId);
  return myImage.toURL();
}