import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import './Cart.css';

const Cart = () => {
  const { items, getTotalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    // In a real app, this would redirect to a payment processor
    alert('Thank you for your order! This is a demo - no actual payment will be processed.');
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-header">
            <h1>Your Cart</h1>
          </div>
          <div className="empty-state">
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <Link to="/menu" className="btn btn-primary">
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Your Cart</h1>
          <p>{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {items.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <div className="cart-total">
              <h3>Order Summary</h3>
              <div className="total-breakdown">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>Delivery Fee:</span>
                  <span>$2.99</span>
                </div>
                <div className="total-row total-final">
                  <span>Total:</span>
                  <span className="total-amount">
                    ${(getTotalPrice() + 2.99).toFixed(2)}
                  </span>
                </div>
              </div>
              <button 
                className="btn btn-primary checkout-btn" 
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
              <button 
                className="btn btn-outline clear-cart-btn" 
                onClick={clearCart}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
