import React, { useContext } from 'react'
import Nav from './Nav'
import { MyData } from './App';

import CategoriesList from './CategoriesList';
import { Link } from 'react-router-dom';
function Header() {
    const {cart,setShowCart }=useContext(MyData);
  return (
    <div>
       <div className="container">
          <div className="row">
            <div className="col-sm-5">
            </div>
            <div className="col-sm-5">
              <h2> E COMMERCE </h2>
            </div>
            <div className="col-sm-2" style={{ cursor: 'pointer', color:'black'}} onClick={()=>{
         setShowCart(true);  }} >
                {<Nav/>}
             <p> Cart ({cart.length})</p>
            </div>
          </div>
        </div>
        <div className='head'>
        <div className='logo'> MyShopping App </div>
          <div>  <a href='/'> Home</a></div>
         <div>  <a href='about'> About</a></div>
         <div>  <a href='productall'> All Products</a></div>
        </div>
        
       
    </div>

  )
}

export default Header
