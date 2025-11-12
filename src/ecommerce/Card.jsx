import React, { useContext } from 'react';
import { MyData } from './App';
import { Link } from 'react-router-dom';

function Cart() {
  const { cart } = useContext(MyData);
  if (cart.length === 0) {
    return <p>Your cart is empty.</p>;
  }
  return (
    <div style={{ padding: 20, border: '1px solid #ccc', marginTop: 10 }}>
      <h3>Cart Items </h3>
      <Link to="/productall"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-arrow-left" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
</svg></Link>
      {cart.map((product, index) => (
        <div key={index} className='row cartitem' style={{ marginBottom: 10 }}>
          <h3 className='col-sm-4'>{product.title}</h3>
          <img className='col-sm-6'
            src={product.thumbnail}
            alt={product.title}
            style={{ width: 200, height: 'auto' }}
          />
          <strong className='col-sm-2'>Price: ${product.price}</strong>
        </div>
      ))}
    </div>
  );
}
export default Cart;
