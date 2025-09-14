import React from 'react';

const ProductPopup = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>&times;</button>
        <h2>{product.name}</h2>
        <img src={product.image} alt={product.name} />
        <p>Ratings: {product.rating}</p>
      </div>
    </div>
  );
};

export default ProductPopup;
