// ==============================
// PRODUCT DATABASE
// ==============================

const products = [

{
id:1,
name:"Premium Cotton Shirt",
brand:"Nike",
price:999,
oldPrice:1999,
image:"images/products/product1.jpg"
},

{
id:2,
name:"Women's Blazer",
brand:"Zara",
price:1499,
oldPrice:2499,
image:"images/products/product2.jpg"
},

{
id:3,
name:"Running Shoes",
brand:"Adidas",
price:1999,
oldPrice:2999,
image:"images/products/product3.jpg"
},

{
id:4,
name:"Luxury Handbag",
brand:"Gucci",
price:1799,
oldPrice:2699,
image:"images/products/product4.jpg"
},

{
id:5,
name:"Classic Hoodie",
brand:"Puma",
price:1299,
oldPrice:1999,
image:"images/products/product5.jpg"
},

{
id:6,
name:"Denim Jeans",
brand:"Levi's",
price:1699,
oldPrice:2499,
image:"images/products/product6.jpg"
},

{
id:7,
name:"Women's Kurti",
brand:"Biba",
price:999,
oldPrice:1499,
image:"images/products/product7.jpg"
},

{
id:8,
name:"Luxury Watch",
brand:"Titan",
price:2499,
oldPrice:3499,
image:"images/products/product8.jpg"
}

];
// ==============================
// LOCAL STORAGE
// ==============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let users = JSON.parse(localStorage.getItem("users")) || [];

let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
// ==============================
// SAVE FUNCTIONS
// ==============================

function saveCart(){

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

}

function saveUsers(){

localStorage.setItem(

"users",

JSON.stringify(users)

);

}

function saveCurrentUser(){

localStorage.setItem(

"currentUser",

JSON.stringify(currentUser)

);

}
// ==============================
// CART COUNT
// ==============================

function updateCartCount(){

const cartCount = document.querySelector(".cart-count");

if(!cartCount) return;

cartCount.innerHTML = cart.length;

}

updateCartCount();
// ==============================
// BACK TO TOP
// ==============================

const backBtn = document.getElementById("backToTop");

if(backBtn){

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

backBtn.style.display="flex";

}else{

backBtn.style.display="none";

}

});

backBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

}
// ==============================
// REGISTER
// ==============================

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("fullName").value.trim();

const email=document.getElementById("registerEmail").value.trim();

const phone=document.getElementById("phone").value.trim();

const password=document.getElementById("registerPassword").value;

const confirm=document.getElementById("confirmPassword").value;

if(password!==confirm){

alert("Passwords do not match!");

return;

}

const exists=users.find(user=>user.email===email);

if(exists){

alert("User already exists!");

return;

}

const newUser={

name,

email,

phone,

password

};

users.push(newUser);

saveUsers();

alert("Registration Successful!");

window.location.href="login.html";

});

}
// ==============================
// LOGIN
// ==============================

const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

const email=document.getElementById("loginEmail").value.trim();

const password=document.getElementById("loginPassword").value;

const user=users.find(

u=>u.email===email &&

u.password===password

);

if(!user){

alert("Invalid Email or Password");

return;

}

currentUser=user;

saveCurrentUser();

alert("Login Successful!");

window.location.href="index.html";

});

}
// ==============================
// LOAD PROFILE
// ==============================

if(currentUser){

const profileName=document.querySelector(".profile-sidebar h2");

const profileEmail=document.querySelector(".profile-sidebar p");

if(profileName){

profileName.innerHTML=currentUser.name;

}

if(profileEmail){

profileEmail.innerHTML=currentUser.email;

}

}
// ==============================
// LOAD PROFILE
// ==============================

if(currentUser){

const profileName=document.querySelector(".profile-sidebar h2");

const profileEmail=document.querySelector(".profile-sidebar p");

if(profileName){

profileName.innerHTML=currentUser.name;

}

if(profileEmail){

profileEmail.innerHTML=currentUser.email;

}

}
// ==============================
// LOGOUT
// ==============================

const logoutBtn=document.querySelector(".logout-btn");

if(logoutBtn){

logoutBtn.addEventListener("click",()=>{

localStorage.removeItem("currentUser");

alert("Logged Out Successfully");

window.location.href="login.html";

});

}
// ==============================
// ADD TO CART
// ==============================

const addCartButtons = document.querySelectorAll(".add-cart-btn");

addCartButtons.forEach(button=>{

button.addEventListener("click",()=>{

const id = Number(button.dataset.id);

const product = products.find(item=>item.id===id);

if(!product) return;

const existing = cart.find(item=>item.id===id);

if(existing){

existing.quantity++;

}else{

cart.push({

...product,

quantity:1

});

}

saveCart();

updateCartCount();

alert(product.name + " added to cart!");

});

});
// ==============================
// LOAD CART
// ==============================

function loadCart(){

const cartContainer=document.querySelector(".cart-items");

if(!cartContainer) return;

cartContainer.innerHTML="";

let total=0;

cart.forEach(item=>{

total += item.price * item.quantity;

cartContainer.innerHTML += `

<div class="cart-card">

<img src="${item.image}" alt="${item.name}">

<div class="cart-info">

<p class="brand">${item.brand}</p>

<h2>${item.name}</h2>

<p class="cart-price">₹${item.price}</p>

<div class="cart-quantity">

<button onclick="decreaseQuantity(${item.id})">-</button>

<input type="number" value="${item.quantity}" readonly>

<button onclick="increaseQuantity(${item.id})">+</button>

</div>

<button class="remove-btn"

onclick="removeItem(${item.id})">

Remove

</button>

</div>

</div>

`;

});

updateTotal(total);

}

loadCart();
// ==============================
// INCREASE QUANTITY
// ==============================

function increaseQuantity(id){

const item=cart.find(product=>product.id===id);

if(item){

item.quantity++;

saveCart();

loadCart();

updateCartCount();

}

}
// ==============================
// DECREASE QUANTITY
// ==============================

function decreaseQuantity(id){

const item=cart.find(product=>product.id===id);

if(!item) return;

item.quantity--;

if(item.quantity<=0){

cart=cart.filter(product=>product.id!==id);

}

saveCart();

loadCart();

updateCartCount();

}
// ==============================
// REMOVE ITEM
// ==============================

function removeItem(id){

cart = cart.filter(item=>item.id!==id);

saveCart();

loadCart();

updateCartCount();

}
// ==============================
// TOTAL PRICE
// ==============================

function updateTotal(total){

const subtotal=document.querySelector(".subtotal");

const grandTotal=document.querySelector(".grand-total");

if(subtotal){

subtotal.innerHTML="₹"+total;

}

if(grandTotal){

grandTotal.innerHTML="₹"+(total-200);

}

}
// ==============================
// CHECKOUT
// ==============================

const checkoutForm = document.getElementById("checkoutForm");

if(checkoutForm){

checkoutForm.addEventListener("submit",function(e){

e.preventDefault();

if(cart.length===0){

alert("Your cart is empty!");

return;

}

const orderId="FV"+Date.now();

localStorage.setItem("orderId",orderId);

localStorage.removeItem("cart");

cart=[];

window.location.href="order-success.html";

});

}
// ==============================
// ORDER SUCCESS
// ==============================

const orderIdBox=document.getElementById("orderId");

if(orderIdBox){

const id=localStorage.getItem("orderId");

if(id){

orderIdBox.innerHTML=id;

}

}
// ==============================
// SEARCH PRODUCTS
// ==============================

const searchInput=document.querySelector(".search-box input");

if(searchInput){

searchInput.addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const cards=document.querySelectorAll(".product-card");

cards.forEach(card=>{

const title=card.innerText.toLowerCase();

if(title.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}
// ==============================
// PRODUCT GALLERY
// ==============================

const thumbnails=document.querySelectorAll(".thumbnail-images img");

const mainImage=document.querySelector(".main-product-image img");

if(mainImage){

thumbnails.forEach(image=>{

image.addEventListener("click",()=>{

mainImage.src=image.src;

});

});

}
// ==============================
// NEWSLETTER
// ==============================

const newsletter=document.querySelector(".newsletter-form");

if(newsletter){

newsletter.addEventListener("submit",function(e){

e.preventDefault();

const email=this.querySelector("input").value;

if(email===""){

alert("Enter Email");

return;

}

alert("Thank you for subscribing!");

this.reset();

});

}
// ==============================
// WISHLIST
// ==============================

const hearts=document.querySelectorAll(".wishlist");

hearts.forEach(item=>{

item.addEventListener("click",()=>{

item.classList.toggle("active");

});

});
// ==============================
// SMOOTH SCROLL
// ==============================

document.querySelectorAll("a[href^='#']").forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});
// ==============================
// ACTIVE NAVIGATION
// ==============================

const currentPage=window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link=>{

if(link.getAttribute("href")===currentPage){

link.classList.add("active");

}

});
// ==============================
// CURRENT YEAR
// ==============================

const year=document.getElementById("year");

if(year){

year.innerHTML=new Date().getFullYear();

}