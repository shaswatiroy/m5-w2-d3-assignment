import React from 'react';
import './Header.css';

const Header = ({ totalItems, onShowCart }) => {
  return (
    <div className="header">
      <h1>Shop 2 <span style={{ color: 'white', backgroundColor: '#000' }}>R</span>eact</h1>
      <div className="cart-icon" onClick={onShowCart}>
        <span role="img" aria-label="cart">🛒</span>
        <span className="cart-count">{totalItems} items</span>
      </div>
    </div>
  );
};



export default Header;
