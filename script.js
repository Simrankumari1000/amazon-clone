/* =========================
   AMAZON CLONE JAVASCRIPT
========================= */


/* =========================
   VARIABLES
========================= */

const cart = [];

const addCartButtons = document.querySelectorAll(".add-cart");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const cartBtn = document.getElementById("cartBtn");

const checkoutBtn = document.getElementById("checkoutBtn");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const category = document.getElementById("category");


/* =========================
   ADD TO CART
========================= */

addCartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productName = button.dataset.product;
        const productPrice = Number(button.dataset.price);

        const product = {
            name: productName,
            price: productPrice
        };

        cart.push(product);

        updateCart();

        alert(productName + " added to cart!");

    });

});


/* =========================
   UPDATE CART
========================= */

function updateCart() {

    cartCount.textContent = cart.length;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

        cartTotal.textContent = "0";

        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function (product, index) {

        total += product.price;

        const item = document.createElement("div");

        item.classList.add("cart-item");

        item.innerHTML = `
            <div>
                <strong>${product.name}</strong>
                <p>₹${product.price}</p>
            </div>

            <button class="remove-btn">
                Remove
            </button>
        `;

        item.querySelector(".remove-btn").addEventListener("click", function () {

            removeFromCart(index);

        });

        cartItems.appendChild(item);

    });

    cartTotal.textContent = total.toLocaleString("en-IN");
}


/* =========================
   REMOVE FROM CART
========================= */

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


/* =========================
   CART BUTTON
========================= */

cartBtn.addEventListener("click", function () {

    document.getElementById("cartSection").scrollIntoView({
        behavior: "smooth"
    });

});


/* =========================
   SEARCH
========================= */

function performSearch() {

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {

        alert("Please enter something to search.");

        return;
    }

    alert("Searching for: " + searchValue);

}


searchBtn.addEventListener("click", performSearch);


searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        performSearch();

    }

});


/* =========================
   CATEGORY
========================= */

category.addEventListener("change", function () {

    const selectedCategory = category.value;

    if (selectedCategory === "all") {

        alert("Showing all products.");

    } else {

        alert("Showing " + selectedCategory + " products.");

    }

});


/* =========================
   SHOP NOW
========================= */

const shopNowBtn = document.querySelector(".shop-now-btn");

shopNowBtn.addEventListener("click", function () {

    document.querySelector(".products").scrollIntoView({
        behavior: "smooth"
    });

});


/* =========================
   BACK TO TOP
========================= */

const backToTop = document.querySelector(".back-to-top");

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   SEE MORE
========================= */

const seeMoreLinks = document.querySelectorAll(".category-card a");

seeMoreLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const categoryName =
            link.parentElement.querySelector("h3").textContent;

        alert("Opening " + categoryName + " products...");

    });

});


/* =========================
   MENU ITEMS
========================= */

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(function (item) {

    item.addEventListener("click", function () {

        const menuName = item.textContent.trim();

        alert("You clicked: " + menuName);

    });

});


/* =========================
   ALL MENU
========================= */

const allMenu = document.getElementById("allMenu");

allMenu.addEventListener("click", function () {

    alert("Menu opened!");

});


/* =========================
   CHECKOUT
========================= */

checkoutBtn.addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    alert(
        "Order placed successfully! 🎉"
    );

});