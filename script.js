let cart = [];
let total = 0;

let products = [
    { name: "Apple", price: 50, img: "apple.webp", category: "fruit" },
    { name: "Banana", price: 30, img: "banana.webp", category: "fruit" },
    { name: "Orange", price: 60, img: "orange.webp", category: "fruit" },
    { name: "Tomato", price: 40, img: "tomato.webp", category: "fruit" },
    { name: "Potato", price: 25, img: "potato.webp", category: "fruit" },
    { name: "Onion", price: 35, img: "onion.webp", category: "fruit" },
    { name: "Milk", price: 55, img: "milk.webp", category: "fruit" },
    { name: "Butter", price: 80, img: "butter.webp", category: "fruit" },
    { name: "Cheese", price: 120, img: "cheese.webp", category: "fruit" },
    { name: "Bread", price: 40, img: "bread.webp", category: "fruit" },
    { name: "Eggs", price: 70, img: "eggs.webp", category: "fruit" },
    { name: "Curd", price: 50, img: "curd.webp", category: "fruit" },
    { name: "Rice", price: 100, img: "rice.webp", category: "fruit" },
    { name: "Sugar", price: 45, img: "sugar.webp", category: "fruit" },
    { name: "Oil", price: 150, img: "oil.webp", category: "fruit" },
    { name: "Tooth Paste", price: 100, img: "toothpaste.webp" }
];

let dairyProducts = [
    { name: "Milk", price: 55, img: "milk.webp" },
    { name: "Butter", price: 80, img: "butter.webp" },
    { name: "Cheese", price: 120, img: "cheese.webp" },
    { name: "Curd", price: 50, img: "curd.webp" },
    { name: "Paneer", price: 90, img: "paneer.webp" },
    { name: "Yogurt", price: 60, img: "yogurt.webp" },
    { name: "Lassi", price: 20, img: "lassi.webp" },
    { name: "Ice Cream", price: 40, img: "icecream.webp", category: "dairy" }
];

let allProducts = [...products, ...dairyProducts];

// Load products
function loadProducts() {
    let container = document.getElementById("products");

    products.forEach((p, index) => {
        container.innerHTML += `
        <div class="card">
            <img src="${p.img}">
            <h4>${p.name}</h4>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${index})">Add</button>
        </div>`;
    });
}

function addToCart(index) {
    cart.push(products[index]);
    total += products[index].price;

    document.getElementById("count").innerText = cart.length;
    updateCart();
}

//dairyProducts Function
function loadDairy() {
    let container = document.getElementById("dairy");

    dairyProducts.forEach((p, index) => {
        container.innerHTML += `
        <div class="card">
            <img src="${p.img}">
            <h4>${p.name}</h4>
            <p>₹${p.price}</p>
            <button onclick="addDairyToCart(${index})">Add</button>
        </div>`;
    });
}

function addDairyToCart(index) {
    cart.push(dairyProducts[index]);
    total += dairyProducts[index].price;

    document.getElementById("count").innerText = cart.length;
    updateCart();
}

function updateCart() {
    let list = document.getElementById("cartItems");
    list.innerHTML = "";

    cart.forEach(item => {
        list.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
    });

    document.getElementById("total").innerText = total;
}

function showCart() {
    let cartBox = document.getElementById("cartBox");
    cartBox.style.display = cartBox.style.display === "block" ? "none" : "block";
}

function checkout() {
    alert("Payment Successful! 🎉");
    cart = [];
    total = 0;
    updateCart();
    document.getElementById("count").innerText = 0;
}
//search function
function searchItems() {
    let input = document.getElementById("search").value.toLowerCase();
    if (input === "") {
        loadProducts();
        loadDairy();
        return;
    }
    let filtered = allProducts.filter(p =>
        p.name.toLowerCase().includes(input)
    );

    displaySearchResults(filtered);
}

//display function
function displaySearchResults(items) {
    let fruitsContainer = document.getElementById("products");
    let dairyContainer = document.getElementById("dairy");

    fruitsContainer.innerHTML = "";
    dairyContainer.innerHTML = "";

    if (items.length === 0) {
        fruitsContainer.innerHTML = "<p>No items found</p>";
        return;
    }

    items.forEach((p) => {
        let card = `
        <div class="card">
            <img src="${p.img}">
            <h4>${p.name}</h4>
            <p>₹${p.price}</p>
            <button onclick='addSearchToCart(${JSON.stringify(p)})'>Add</button>
        </div>`;

        if (p.category === "fruit") {
            fruitsContainer.innerHTML += card;
        } else if (p.category === "dairy") {
            dairyContainer.innerHTML += card;
        }
    });
}

function addSearchToCart(product) {
    cart.push(product);
    total += product.price;

    document.getElementById("count").innerText = cart.length;
    updateCart();
}

loadProducts();
loadDairy();