let cart = [];

// ADD TO CART
function addToCart(name, price) {
    cart.push({ name, price });

    // small feedback (feels real)
    alert(name + " added to cart");

    updateCart();
}

// UPDATE CART UI
function updateCart() {
    const panel = document.getElementById("cart-items");
    const count = document.getElementById("cart-count");

    if (!panel || !count) return;

    panel.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        let div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <span>${item.name}</span>
            <span>₹${item.price}</span>
        `;

        panel.appendChild(div);
    });

    // TOTAL
    let totalDiv = document.createElement("div");
    totalDiv.style.marginTop = "10px";
    totalDiv.innerHTML = `<strong>Total: ₹${total}</strong>`;

    panel.appendChild(totalDiv);

    count.innerText = cart.length;
}

// TOGGLE CART PANEL
function toggleCart() {
    const panel = document.querySelector(".cart-panel");
    panel.classList.toggle("active");
}

// SMOOTH SCROLL
function scrollToSection() {
    const section = document.getElementById("shop");

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// NAVBAR SCROLL EFFECT (premium feel)
window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        nav.style.background = "rgba(0,0,0,0.85)";
    } else {
        nav.style.background = "rgba(0,0,0,0.5)";
    }
});