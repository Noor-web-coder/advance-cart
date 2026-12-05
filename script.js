const productDiv = document.querySelector("#products");
const cartDiv = document.querySelector("#cart");
const clearCart = document.querySelector("#clear");


let products = [
    {id : 1, name : "Laptop", price : 200000, category : "Electronics", stock : 10},
    {id : 2, name : "Mobile", price : 200000, category : "Electronics", stock : 10},
    {id : 3, name : "Headphons", price : 200000, category : "Electronics", stock : 10},
    {id : 4, name : "Shoes", price : 200000, category : "Electronics", stock : 10},
    {id : 5, name : "jeans", price : 200000, category : "Electronics", stock : 10},
    {id : 6, name : "school", price : 200000, category : "Electronics", stock : 10},
    {id : 7, name : "Laptop", price : 200000, category : "Electronics", stock : 10},
    {id : 8, name : "Laptop", price : 200000, category : "Electronics", stock : 10},
    {id : 9, name : "Laptop", price : 200000, category : "Electronics", stock : 10},
];


let cart = [];

console.log(cart);


function shoProduct(){
    productDiv.innerHTML = "";
    products.forEach(product => {
        productDiv.innerHTML +=
         `<div><h3>category : ${product.category}</h3>
         <h3>name : ${product.name}</h3>
          <p>stock : ${product.stock}</p>
          <h3>price : ${product.price}</h3>
          <button onclick="Addcart(${product.id})">Add cart</button>
          </div>
          `
    });
}



function Addcart(id){
    let carts = products.find(product => product.id === id);
    cart.push(carts);
    shoCar();
    
}

function shoCar(){
    cartDiv.innerHTML = "";
    cart.forEach((product, i) => {
        cartDiv.innerHTML +=
        `<div>
         <h3>${product.name} :</h3>
          <p>$${product.price}</p>
          <button onclick="deleteItem(${i})">delete</button>
        </div>`
    });
}

function deleteItem(index){
    cart.splice(index, 1);
    shoCar();
}

clearCart.addEventListener("click", ()=>{
    cart = [];
    shoCar();
})


shoProduct();







