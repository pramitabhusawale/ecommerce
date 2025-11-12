import React, { useContext } from 'react'
import { MyData } from './App';
import { useNavigate } from 'react-router-dom';
import { href, Link } from 'react-router-dom';
import CategoriesList from './CategoriesList';

  const Product = () =>  {
       const { products, selectedCategory,setSelectedProduct,cart,setCart,setShowCart} = useContext(MyData);
       
       const filteredProducts =
         selectedCategory === "all"
           ? products
           : products.filter((p) => p.category === selectedCategory);
     
           const addToCart = (product) => {

    const exists = cart.find((item) => item.id === product.id);
    if (!exists) {
      setCart([...cart, product]);
    }
       setShowCart(true); };
       const navigate = useNavigate();
       return (
          <div>
            <div> <CategoriesList/></div>
              <div> <h2>Products in "{selectedCategory}"</h2></div>
              
         <div
           style={{
             display: "grid",
             gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
             gap: "20px",
           }}  
          >
           {filteredProducts.map((product) => (
             <div
               key={product.id}
               style={{
                 border: "1px solid #ddd",
                 borderRadius: "8px",
                 padding: "10px",
               }} >
                
              <div className="product ">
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
                navigate('/buy', { state: { product } }); }} >
                 Buy  
            </button>
              <button id="btn" onClick={() => addToCart(product)} style={{margin:10}}>  Card </button>
            </p>
          </div>
             </div>
           ))}
         </div>
         </div>
       );};
       export default Product