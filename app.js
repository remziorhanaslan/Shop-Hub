
const shopName = "ShopHub Phones";
console.log(shopName);

let cartCount = 0;
const cartText = document.querySelector("#cart-count");

function showCart() {
    cartText.textContent = cartCount;
}
showCart();

let products = [];

const productList = document.querySelector("#product-list");

function showProduct(product) {
    const card = document.createElement("div");
    card.className = "card";

    const image = document.createElement("img");
    image.src = product.thumbnail;
    image.alt = product.title;

    const title = document.createElement("h3");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = "$" + product.price;

    const description = document.createElement("p");
    description.textContent = "Marka: " + product.brand + ". Stok: " + product.stock + " adet.";
    const button = document.createElement("button");
    button.textContent = "View Details";
    card.append(image, title, price, description, button);
    productList.append(card);

}



async function getProducts() {
    const response = await fetch("https://dummyjson.com/products/category/smartphones");
    const data = await response.json();
    products = data.products;
    products.forEach(showProduct);
}

getProducts();

const searchInput = document.querySelector("#search");

function searchProducts() {
    const word = searchInput.value.toLowerCase();
    const found = products.filter(function (product) {
        return product.title.toLowerCase().includes(word);
    });

    productList.innerHTML = "";
    found.forEach(showProduct);

    if (found.length === 0) {
        productList.textContent = "Ürün bulunamadı.";
    }
}

searchInput.addEventListener("input", searchProducts);








































