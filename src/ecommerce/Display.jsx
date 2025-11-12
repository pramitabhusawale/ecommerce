import React, { useContext } from "react";
import { useNavigate } from 'react-router-dom';
import { MyData } from "./App";
import Carousel from "./Carousel";
import Footer from "./Footer";
function Display() {
  const { data, setSelectedProduct , cart, setCart, setShowCart} = useContext(MyData);
    
    
const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (!exists) {
      setCart([...cart, product]);
    }
   
    setShowCart(true);
  };
  const navigate = useNavigate();
  return (
   
    <div className="prod"> 
    <div> <Carousel/> </div>
      <h2>Products</h2>
            
      {data.map((product) => (
        <div className="product-container" key={product.id}>
          <div className="product">
            <b>{product.title}</b>
            <br />
            <img src={product.thumbnail} alt={product.title} />
            <br />
            <p>
              <strong>Category:</strong> {product.category}
            </p>
            <p>
              <strong>Price:</strong> ${product.price}
            </p>
            <p className='buy-btn'>
              <button id="btn"  onClick={() => {
    setSelectedProduct(product); 
    navigate('/buy', { state: { product } }); }}>
              Buy
            </button>
              <button id="btn" onClick={() => addToCart(product)} style={{margin:10}}>  Card </button>
            </p>
          </div>
        </div>
      ))}
      <div> <Footer/> </div>
    </div>
  );
}
export default Display;
