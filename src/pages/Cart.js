import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const { isLoggedIn } = useAuth();
  const { cart, removeFromCart, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const placeOrder = () => {
    if (!isLoggedIn) {
      alert("Please login to place order");
      return;
    }

    setOrderPlaced(true);
    clearCart();
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cart.length === 0 && !orderPlaced && <p>Cart is empty</p>}

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.name} (x{item.qty})</span>
          <span>₹{item.price * item.qty}</span>
          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h3 style={{ marginTop: "20px" }}>
            Total: ₹{totalAmount}
          </h3>

          <button className="place-order-btn" onClick={placeOrder}>
            Pay Later & Place Order
          </button>
        </>
      )}

      {orderPlaced && (
        <h3 style={{ color: "green", marginTop: "20px" }}>
          ✅ Order placed! Thank you
        </h3>
      )}
    </div>
  );
}

export default Cart;
