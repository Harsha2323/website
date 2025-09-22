import React from 'react';
import './TestimonialCard.css';

const TestimonialCard = ({ testimonial }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index} 
        className={`star ${index < rating ? 'filled' : 'empty'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="testimonial-card card">
      <div className="stars">
        {renderStars(testimonial.rating)}
      </div>
      <p className="testimonial-text">"{testimonial.text}"</p>
      <p className="testimonial-author">- {testimonial.author}</p>
    </div>
  );
};

export default TestimonialCard;
