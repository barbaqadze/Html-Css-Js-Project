
let ul = document.querySelector("ul")
let section = document.querySelector("section")

fetch("https://restaurant.stepprojects.ge/api/Categories/GetAll")
.then( pasuxi => pasuxi.json() )
.then( data => data.forEach(item => ul.innerHTML += `<li onclick="getFoods(${item.id})"> <button> ${item.name} </button> </li> `) )

function getAll() {
    section.innerHTML = ""
    fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
    .then(pasuxi => pasuxi.json())
    .then(data => data.forEach(item => section.innerHTML += cards(item)))
}

getAll()


function cards(item) {
    return `<div class="card" style="width: 18rem;">
    <img class="images" src="${item.image}" class="card-img-top" alt="...">
    <div class="card-body">
      <h5 class="card-title">${item.name}</h5>
      <p class="card-text"><p>spiciness:${item.spiciness}</p>$${item.price}</p>
      <a class="add-cart" href="#" class="btn btn-primary" onclick="addToCart(${item.id}, ${item.price}, 1)">Add to cart</a>
    </div>
  </div>`
}

function getFoods(id) {
    fetch(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${id}`)
    .then(pasuxi => pasuxi.json())
    .then( data => {
        section.innerHTML = ""
        data.products.forEach(item => section.innerHTML += cards(item))
    } )
}



let allCards = document.querySelector("section")
let spiciness = document.querySelector("#spiciness")
let nuts = document.querySelector("#nuts")
let vegeterian = document.querySelector("#vegeterian")


fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
.then( res => res.json() )
.then( data =>  data.forEach( item  => allCards.innerHTML += card(item) ))


function card(item) {
    return `<div class="card" style="width: 18rem;">
    <img class="images" src="${item.image}" class="card-img-top" alt="...">
    <div class="card-body">
      <h5 class="card-title">${item.name}</h5>
      <p class="card-text"><p>spiciness:${item.spiciness}</p>$${item.price}</p>
      <a class="add-cart" href="#" class="btn btn-primary" onclick="addToCart(${item.id}, ${item.price}, 1)">Add to cart</a>
    </div>
  </div>`
}


function filterFoods() {
  

    let sicxare;

    if(spiciness.value == "-1") {
        sicxare = ""
    }
    else {
        sicxare = spiciness.value
    }


    fetch(`https://restaurant.stepprojects.ge/api/Products/GetFiltered?vegeterian=${vegeterian.checked}&nuts=${nuts.checked}&spiciness=${sicxare}`)
    .then( res => res.json() )
    .then( data => {
        allCards.innerHTML = ""
        if(data.length > 0) {
            data.forEach( item  => allCards.innerHTML += card(item) )
        }
         else {
            allCards.innerHTML = "<h1> ვერაფერი მოიძებნა...... </h1>"
         }
    } )
}


function addToCart(id, price, quantity) {
    event.preventDefault();

    const cartInfo = {
        productId: id,
        price: price,
        quantity: quantity
    };

    fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(cartInfo),
    })
    .then(res => res.json())
    .then(data => {
        alert("პროდუქტი დაემატა კალათაში!");

    })
    .catch(error => console.error("შეცდომა პროდუქტის კალათაში დამატებისას: ", error));
}



