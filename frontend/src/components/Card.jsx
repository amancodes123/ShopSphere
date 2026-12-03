
import { X, Plus, Minus, Trash2 } from "lucide-react";

function Cart({ cart, onClose, onUpdate, onRemove }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-overlay">
      <div className="cart-panel">

        <div className="cart-header">
          <h2>Your Shopping Cart</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty!</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div className="cart-item" key={item.id}>

                  <img src={item.image} alt={item.name} />

                  <div className="cart-details">
                    <h4>{item.name}</h4>
                    <p>₹{item.price.toLocaleString("en-IN")}</p>

                    <div className="quantity">
                      <button onClick={() =>
                        onUpdate(item.id, item.quantity - 1)
                      }>
                        <Minus size={14} />
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() =>
                        onUpdate(item.id, item.quantity + 1)
                      }>
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => onRemove(item.id)}
                  >
                    <Trash2 size={18} />
                  </button>

                </div>
              ))}
            </div>

            <div className="cart-footer">
              <h3>
                Total: ₹{total.toLocaleString("en-IN")}
              </h3>
              <button className="checkout-button">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Cart;
