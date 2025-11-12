import React, { useContext } from 'react'
import { MyData } from './App';

function Showcart() {
     const {cart, selectedProduct, setSelectedProduct } = useContext(MyData);
  return ( 
    <>
     <h1> hello</h1>
    </>
  )
}

export default Showcart
