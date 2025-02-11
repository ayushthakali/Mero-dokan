// Fetch and display products
fetch("http://localhost:5000/products")
  .then(res => res.json())
  .then(products => {
    const productContainer = document.getElementById("products");
    products.forEach(product => {
      const div = document.createElement("div");
      div.classList.add("product");
      div.innerHTML = `
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>Price: Rs.${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      `;
      productContainer.appendChild(div);
    });
  });

// Add product to cart
function addToCart(productId) {
  fetch("http://localhost:5000/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ product_id: productId }),
  })
  .then(res => res.json())
  .then(data => alert(data.message));
} 

// Fetch and display cart items
if (window.location.pathname.includes("cart.html")) {
  fetch("http://localhost:5000/cart")
    .then(res => res.json())
    .then(cartItems => {
      let total=0;
      const cartContainer = document.getElementById("cart");
      if (cartItems.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        return;
      }
      cartItems.forEach(item => {
        total+=Number(item.price)*Number(item.quantity);
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
          <img src="${item.image}">
          <h3>${item.name}</h3>
          <p>Price: Rs.${item.price}</p>
          <p>Quantity: ${item.quantity}</p>
        `;
        cartContainer.appendChild(div);
      });
      
      const checkout = document.getElementById("checkout-btn")
      checkout.onclick=()=> {
        fetch("http://localhost:5000/checkout", {
          method: "POST",
        })
          .then(res => res.json())
          .then(data => {
            alert(`Your total cost is Rs.${total}`);
            cartContainer.innerHTML="<p>Order placed successfully! Cart cleared.</p>";
          })
          .catch(err => console.error("Error during checkout:", err));
      }
      
      const clearCart = document.getElementById("clear-cart")
      clearCart.onclick=()=>{
        if (confirm("Are you sure you want to clear your cart?")){
          fetch("http://localhost:5000/cart", { 
          method: "DELETE" })
          .then(res => res.json())
          .then(data => {
            alert(data.message);
            cartContainer.innerHTML="<p>Your cart is empty.</p>";
            location.reload(true); 
        })
        .catch(error => console.error("Error clearing cart:", error));
      }}
    });
}



