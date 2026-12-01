let cart = [];
const storedCart = localStorage.getItem('cart');
if (storedCart) {
    try {
        cart = JSON.parse(storedCart);
    } catch (error) {
        console.error("Invalid JSON data in cart:", error);
        cart = [];
    }
}
// Get references to the buttons and the input field
const decreaseButton = document.getElementById("decrease");
const increaseButton = document.getElementById("increase");
const quantityInput = document.getElementById("quantityInput");

// Decrease the number when the minus button is clicked
decreaseButton.addEventListener("click", function() {
    let currentValue = parseInt(quantityInput.value);
    if (currentValue > 1) {  // Prevent value from going below 1
        quantityInput.value = currentValue - 1;
    }
});

// Increase the number when the plus button is clicked
increaseButton.addEventListener("click", function() {
    let currentValue = parseInt(quantityInput.value);
    quantityInput.value = currentValue + 1;
});
