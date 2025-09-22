import React from 'react';
import { useCart } from '../context/CartContext';
import './MenuItemCard.css';

const MenuItemCard = ({ item }) => {
  const { addToCart, items } = useCart();
  
  const isInCart = items.some(cartItem => cartItem.id === item.id);

  const handleAddToCart = () => {
    addToCart(item);
  };

  return (
    <div className="menu-item-card card">
      <img src={item.image} alt={item.name} className="card-image" />
      <div className="card-content">
        <div className="menu-item-header">
          <h3 className="card-title">{item.name}</h3>
          <span className="menu-item-category">{item.category}</span>
        </div>
        <p className="card-price">${item.price.toFixed(2)}</p>
        <p className="card-description">{item.description}</p>
        <button 
          className="btn btn-primary add-to-cart-btn" 
          onClick={handleAddToCart}
          disabled={isInCart}
        >
          {isInCart ? 'Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default MenuItemCard;
