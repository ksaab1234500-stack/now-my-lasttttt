let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = total;
}

function closeModal() {
  document.getElementById("cartModal").style.display = "none";
}

function placeOrder() {
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  const order = {
    items: cart,
    total: total,
    paymentMethod: paymentMethod
  };

  // Simulate sending to backend
  console.log("Order placed:", order);
  alert("Order placed! Payment method: " + paymentMethod);
  cart = [];
  total = 0;
  updateCart();
  closeModal();
}