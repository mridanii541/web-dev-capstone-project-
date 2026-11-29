let itemCount = 0;
let orderTotal = 0;

const summary = document.getElementById("cart-summary");
const total = document.getElementById("cart-total");

document.querySelectorAll(".plus-button").forEach(function(button) {
  button.addEventListener("click", function() {
    const name = button.getAttribute("data-name");
    const price = Number(button.getAttribute("data-price"));

    itemCount = itemCount + 1;
    orderTotal = orderTotal + price;

    summary.textContent = itemCount + (itemCount === 1 ? " item in your bag" : " items in your bag");
    total.textContent = "₹" + orderTotal;

    button.textContent = "✓";
    setTimeout(function() {
      button.textContent = "+";
    }, 700);
  });
});
