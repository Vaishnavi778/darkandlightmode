import React from 'react';

const products = [
  { id: 1, name: 'T-Shirt', price: 499 ,image:<img id="ui" src="tshirt.jpg"/> },
  { id: 2, name: 'Jeans', price: 1299,image:<img id="ui" src="jeans.webp"/> },
  { id: 3, name: 'Shoes', price: 1999,image:<img id="i" src="shoes.avif" />},
];

function ProductList({ onAddToCart }) {
  return (
    <div className="product-list">
      <h2>Products</h2>
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <span>{product.name}</span>
          <span>₹{product.price}</span>
          <span >{product.image}</span>
          <button onClick={() => onAddToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
