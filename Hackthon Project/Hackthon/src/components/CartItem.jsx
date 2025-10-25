import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="card mb-3">
      <div className="row g-0">
        <div className="col-md-3">
          <img 
            src={item.image} 
            className="img-fluid rounded-start h-100" 
            alt={item.title}
            style={{objectFit: 'contain', padding: '10px', maxHeight: '150px'}}
          />
        </div>
        <div className="col-md-9">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start">
              <h5 className="card-title">{item.title.slice(0, 60)}...</h5>
              <button 
                className="btn btn-outline-danger btn-sm"
                onClick={handleRemove}
              >
                ×
              </button>
            </div>
            <p className="card-text text-primary fw-bold">${item.price}</p>
            <div className="d-flex align-items-center">
              <button 
                className="btn btn-outline-secondary btn-sm"
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <span className="mx-3 fw-bold">{item.quantity}</span>
              <button 
                className="btn btn-outline-secondary btn-sm"
                onClick={() => handleQuantityChange(item.quantity + 1)}
              >
                +
              </button>
              <span className="ms-3 fw-bold text-success">
                Total: ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;