import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './FeaturedDish.css';

const FeaturedDish = ({ dish }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(dish);
  };

  return (
    <div className="featured-dish card">
      <img src={dish.image} alt={dish.name} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{dish.name}</h3>
        <p className="card-price">${dish.price.toFixed(2)}</p>
        <p className="card-description">{dish.description}</p>
        <div className="featured-dish-actions">
          <button 
            className="btn btn-primary" 
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
          <Link to="/menu" className="btn btn-outline">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturedDish;
