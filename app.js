
const shopName = "ShopHub Phones";
console.log(shopName);

let cartCount = 0;
const cartText = document.querySelector("#cart-count");

function showCart() {
    cartText.textContent = cartCount;
}
showCart();

const products = [
    {
        title: "iPhone 13 Pro",
        price: 1099.99,
        description: "Güçlü kamerası ve parlak ekranı olan şık bir telefon."
    },
    {
        title: "Samsung Galaxy S10",
        price: 699.99,
        description: "Geniş ekranlı, hafif ve hızlı bir telefon."
    },
    {
        title: "Oppo A57",
        price: 249.99,
        description: "Günlük kullanım için uygun fiyatlı bir telefon."
    },
    {
        title: "Realme C35",
        price: 149.99,
        description: "Bütçe dostu, pili uzun giden bir telefon."
    }

];

const productList = document.querySelector("#product-list");

function showProduct(product) {
const card = document.createElement("div");
card.className = "card";

const title = document.createElement("h3");
title.textContent = product.title;

const price = document.createElement("p");
price.className = "price";
price.textContent = "$" + product.price;

const description = document.createElement("p");
description.textContent = product.description;

card.append(title, price, description);
productList.append(card);

}


products.forEach(showProduct);




