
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

console.log(products.length);
console.log(products[0].title);
