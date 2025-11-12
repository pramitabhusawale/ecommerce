import React, { useEffect, useState, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Product from './Product';
import Buynow from './Buynow';
import Card from './Card';
import Header from './Header';
import Display from './Display';
import About from './About';

export const MyData = createContext();

const App = () => {
  const [data, setdata] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

 
   useEffect(() => {
     fetch("https://dummyjson.com/products")
       .then((res) => res.json())
       .then((data) => {
         setProducts(data.products);
         const uniqueCategories = ["all", ...new Set(data.products.map((p) => p.category))];
         setCategories(uniqueCategories);
       })
       .catch((err) => console.error(err));

     fetch('https://dummyjson.com/products')
           .then(response => response.json())
      .then(data =>setdata(data.products))    
      .catch(error => console.error("Error:", error));

   }, []);
 

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  return (
    <MyData.Provider value={{
      categories, data,setdata, setCategories, products, selectedCategory,
      setSelectedCategory, setSelectedProduct, selectedProduct,
      cart, setCart, addToCart, showCart, setShowCart }}>
      
           <Router>
         <Header/>
         
         <Routes>
          <Route path="/" element={ <Display/>}/>
             <Route path="/card" element={ <Card/>}/>
              <Route path="/productall" element={ <Product/>}/>
              <Route path="/buy" element={<Buynow/>}/>
              <Route path="/about" element={<About/>}/>
         </Routes>
     
      </Router>
     
    </MyData.Provider>
  );
};

export default App;