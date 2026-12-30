
const shopName = "ShopHub Phones";
console.log(shopName);

let cartCount = 0;
const cartText=document.querySelector("#cart-count");

function showCart() {
    cartText.textContent = cartCount;
}
showCart();






