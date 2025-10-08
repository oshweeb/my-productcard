import React from 'react';
import './ProductCard.css';
import PropTypes from 'prop-types';

const ProductCard = ({ name, brand, year, price, image }) => {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-img" />
      <div className="name-row">
        <div className="name-brand">
          <h2 className="product-name">
            {name}
          </h2>
          <h2 className="product-name">
            2024</h2>
          </div>
        <button className="card-btn">+</button>
      </div>
      <div className="name-row">
        <div className="name-brand">
          <p className="product-brand">NIKE</p>
        </div>
      </div>
        

      <p className="product-price">${price.toFixed(2)}</p>
    </div>
  );
};

ProductCard.propTypes = {
  name: PropTypes.string.isRequired,
  brand: PropTypes.string.isRequired,
  year: PropTypes.number.isRequired,
  price: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
};

export default ProductCard;
