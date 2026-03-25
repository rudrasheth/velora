let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(name, price) {
    const item = { name, price, id: Date.now() };
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartIcon();
    alert(name + " added to your bag!");
}

function updateCartIcon() {
    const countElement = document.getElementById('bag-count');
    if (countElement) {
        countElement.innerText = cart.length;
    }
}

document.addEventListener("DOMContentLoaded", updateCartIcon);