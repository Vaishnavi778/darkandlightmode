import React, { useState } from 'react';
import './App.css';
import ProductList from './Productlist';
import Cart from './Cart';

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prevItems) => [...prevItems, product]);
  };

  return (
    <div className="app-container">
      <h1 className="title">🛒 My Cart Store</h1>
      <div className="main-content">
        <ProductList onAddToCart={handleAddToCart} />
        <Cart cartItems={cartItems} />
      </div>
    </div>
  );
}

export default App;
