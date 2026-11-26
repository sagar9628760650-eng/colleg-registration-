/* Shared cart code: used by catalogue.html and cart.html */
var CART_KEY = "gibtmCart";

function loadCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch (e) { return []; }
}

function saveCart(items) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(items)); }
    catch (e) { /* storage blocked: cart will not be remembered */ }
}

function updateCartCount() {
    var el = document.getElementById("cartCount");
    if (!el) return;
    var total = loadCart().reduce(function (sum, i) { return sum + i.qty; }, 0);
    el.textContent = total ? " (" + total + ")" : "";
}

function addToCart(item) {
    var items = loadCart();
    var found = items.find(function (i) { return i.id === item.id; });
    if (found) { found.qty += 1; } else { item.qty = 1; items.push(item); }
    saveCart(items);
    updateCartCount();
}

/* "Add to Cart" buttons on the catalogue page */
document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();

    document.querySelectorAll(".add-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
            addToCart({
                id: btn.dataset.id,
                name: btn.dataset.name,
                publisher: btn.dataset.publisher,
                price: parseFloat(btn.dataset.price),
                img: btn.dataset.img
            });
            btn.textContent = "Added";
            clearTimeout(btn.resetTimer);
            btn.resetTimer = setTimeout(function () { btn.textContent = "Add to Cart"; }, 900);
        });
    });
});