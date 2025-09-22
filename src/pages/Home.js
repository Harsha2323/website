import React from 'react';
import { Link } from 'react-router-dom';
import { menuData } from '../data/menuData';
import FeaturedDish from '../components/FeaturedDish';
import TestimonialCard from '../components/TestimonialCard';
import './Home.css';

const Home = () => {
  const featuredDishes = menuData.filter(dish => dish.featured);
  const testimonials = [
    {
      id: 1,
      text: "The best cloud kitchen experience I've ever had! The food is consistently delicious and delivery is always on time.",
      author: "Sarah Johnson",
      rating: 5
    },
    {
      id: 2,
      text: "Amazing quality and taste. The Truffle Mushroom Risotto is absolutely divine. Highly recommend!",
      author: "Michael Chen",
      rating: 5
    },
    {
      id: 3,
      text: "Fresh ingredients, great flavors, and excellent service. This cloud kitchen has become our go-to for family dinners.",
      author: "Emily Rodriguez",
      rating: 5
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Delicious Food Delivered</h1>
          <p>Experience gourmet cuisine from our cloud kitchen, crafted with passion and delivered to your doorstep</p>
          <div className="hero-buttons">
            <Link to="/menu" className="btn btn-primary">View Menu</Link>
            <Link to="/menu" className="btn btn-outline">Order Now</Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About Our Cloud Kitchen</h2>
              <p>
                Welcome to CloudKitchen, where culinary excellence meets modern convenience. 
                Our cloud kitchen concept brings you restaurant-quality meals without the overhead 
                of traditional dining spaces, allowing us to focus entirely on creating exceptional food.
              </p>
              <p>
                We source the finest ingredients and work with experienced chefs to craft dishes 
                that delight your taste buds. From classic comfort food to innovative gourmet creations, 
                every meal is prepared fresh and delivered hot to your location.
              </p>
              <div className="about-features">
                <div className="feature">
                  <h4>Fresh Ingredients</h4>
                  <p>Locally sourced, organic produce</p>
                </div>
                <div className="feature">
                  <h4>Expert Chefs</h4>
                  <p>Experienced culinary professionals</p>
                </div>
                <div className="feature">
                  <h4>Fast Delivery</h4>
                  <p>Hot food delivered in 30 minutes</p>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop" 
                alt="Cloud Kitchen Interior" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="section featured">
        <div className="container">
          <div className="section-title">
            <h2>Featured Dishes</h2>
            <p>Discover our most popular and chef-recommended dishes</p>
          </div>
          <div className="grid grid-3">
            {featuredDishes.map(dish => (
              <FeaturedDish key={dish.id} dish={dish} />
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/menu" className="btn btn-primary" onClick={() => window.scrollTo(0, 0)}>View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials">
        <div className="container">
          <div className="section-title">
            <h2>What Our Customers Say</h2>
            <p>Don't just take our word for it - hear from our satisfied customers</p>
          </div>
          <div className="grid grid-3">
            {testimonials.map(testimonial => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
