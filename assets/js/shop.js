let currentProducts = [...products];

function displayProducts(list) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";

    list.forEach(p => {
        container.innerHTML += `
        <div class="card" onclick="openProduct(${p.id})" style="width:100%; cursor:pointer;">
            <div style="width:100%; height:400px; overflow:hidden; border-radius:8px;">
                <img src="./assets/images/products/${p.image}" style="width:100%; height:100%; object-fit:cover; transition:0.4s ease;">
            </div>
            <h3 style="margin-top:15px; font-family:'Playfair Display'; font-weight:500;">${p.name}</h3>
            <p style="opacity:0.6; font-size:12px; text-transform:uppercase; margin-top:5px;">Handcrafted ${p.category}</p>
            <span style="color:#8d703b; font-weight:600; font-size:18px; display:block; margin:5px 0;">₹${p.price.toLocaleString()}</span>
            <button class="btn btn-white" style="font-size:11px; padding:10px; width:100%;">View Product</button>
        </div>`;
    });
}

function filterProducts(category) {
    if (category === "all") {
        currentProducts = [...products];
    } else {
        currentProducts = products.filter(p => p.category === category);
    }
    displayProducts(currentProducts);
}

function sortProducts(type) {
    if (type === "low") {
        currentProducts.sort((a,b) => a.price - b.price);
    } else if (type === "high") {
        currentProducts.sort((a,b) => b.price - a.price);
    }
    displayProducts(currentProducts);
}

function openProduct(id) {
    localStorage.setItem("productId", id);
    window.location.href = "product.html";
}


document.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);
});