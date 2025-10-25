import React from 'react';
import { useCart } from '../hooks/useCart';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="card product-card h-100">
      <img 
        src={product.image} 
        className="card-img-top product-image" 
        alt={product.title}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.title.slice(0, 50)}...</h5>
        <p className="card-text text-muted small text-capitalize">
          {product.category}
        </p>
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="text-primary">${product.price}</h5>
            <span className="badge bg-success">
              {product.rating.rate} ★
            </span>
          </div>
          <button 
            className="btn btn-primary w-100" 
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;