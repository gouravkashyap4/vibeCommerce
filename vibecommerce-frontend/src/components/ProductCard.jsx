import React from 'react';

export default function ProductCard({product, onAdd}){
  return (
    <div className="card h-100 border-1">
      <img src={product.image} className="card-img-top product-img" alt={product.name} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text mb-2">₹ {product.price}</p>
        <div className="mt-auto">
          <button className="btn btn-outline-dark w-100" onClick={()=>onAdd(product._id)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
