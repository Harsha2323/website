import React from 'react';
import { useCart } from '../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };
  

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="cart-item-description">{item.description}</p>
        <p className="cart-item-price">${item.price.toFixed(2)} each</p>
      </div>

      <div className="quantity-controls">
        <button 
          className="quantity-btn" 
          onClick={() => handleQuantityChange(item.quantity - 1)}
          disabled={item.quantity <= 1}
        >
          -
        </button>
        <span className="quantity-display">{item.quantity}</span>
        <button 
          className="quantity-btn" 
          onClick={() => handleQuantityChange(item.quantity + 1)}
        >
          +
        </button>
      </div>

      <div className="cart-item-total">
        <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
        <button 
          className="remove-btn" 
          onClick={handleRemove}
          title="Remove item"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default CartItem;
