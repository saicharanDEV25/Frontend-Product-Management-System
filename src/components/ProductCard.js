import React from 'react';

function ProductCard({ product, onDelete, onEdit }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: 10,
      margin: 10,
      width: 250,
      borderRadius: 5,
      boxShadow: '2px 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h3>{product.name}</h3>
      <p>Price: {product.price ? product.price.toFixed(2) : '0.00'}</p>
      <p>Description: {product.description ? product.description : '—'}</p>
      <p>Category: {product.category ? product.category : '—'}</p>
      <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
        <button
          onClick={() => {
            if (window.confirm(`Are you sure you want to delete?`)) {
              onDelete(product.id || product._id);
            }
          }}
          style={{
            backgroundColor: 'red',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            cursor: 'pointer',
            borderRadius: 3
          }}
        >
          Delete
        </button>
        <button
          onClick={() => onEdit(product)}
          style={{
            backgroundColor: '#1976d2',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            cursor: 'pointer',
            borderRadius: 3
          }}
        >
          Edit
        </button>
      </div>
    </div>
  );
}

export default ProductCard;