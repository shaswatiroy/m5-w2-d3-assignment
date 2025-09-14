import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ProductPopup from './components/ProductPopup';
import Cart from './components/Cart';
import './index.css';

// product data
const products = [
  {id: 1, name: 'Unisex Cologne', image: './products/cologne.jpg', rating: '4.5/5'},
  {id: 2, name: 'Apple iWatch', image: './products/iwatch.jpg', rating: '3.5/5'},
  {id: 3, name: 'Unique Mug', image: './products/mug.jpg', rating: '5/5'},
  {id: 4, name: 'Mens Wallet', image: './products/wallet.jpg', rating: '4.0/5'},
];

const App = () => {
  const [cart, setCart] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartView, setIsCartView] = useState(false);

  const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);

  const handleAdd = (product) => {
    setCart(prevCart => {
      const newCart = { ...prevCart };
      if (newCart[product.id]) {
        newCart[product.id].quantity += 1;
      } else {
        newCart[product.id] = { ...product, quantity: 1 };
      }
      return newCart;
    });
  };

  const handleRemove = (productId) => {
    setCart(prevCart => {
      const newCart = { ...prevCart };
      if (newCart[productId] && newCart[productId].quantity > 0) {
        newCart[productId].quantity -= 1;
        if (newCart[productId].quantity === 0) {
          delete newCart[productId];
        }
      }
      return newCart;
    });
  };

  const handleShowPopup = (product) => {
    setSelectedProduct(product);
  };

  const handleClosePopup = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="App">
      <Header totalItems={totalItems} onShowCart={() => setIsCartView(true)} />
      {isCartView ? (
        <Cart cartItems={cart} />
      ) : (
        <ProductList
          products={products}
          cart={cart}
          onAdd={handleAdd}
          onRemove={handleRemove}
          onShowPopup={handleShowPopup}
        />
      )}
      {selectedProduct && <ProductPopup product={selectedProduct} onClose={handleClosePopup} />}
    </div>
  );
};

export default App;