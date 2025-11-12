import React, { useContext } from "react";
import { MyData } from "./App";
import { Link } from "react-router-dom";

function Buynow() {
  const { selectedProduct, setSelectedProduct } = useContext(MyData);

    if (!selectedProduct) {
    return null; 
  }
  return (
   
    <div className="buy" style={{ marginTop: 20, borderTop: "1px solid #ccc", paddingTop: 20 }}>
  
        <div className="container">
  <div className="row">
    <div className="col-sm-2">
      <h2>{selectedProduct.title}</h2>
    </div>
    <div className="col-sm-3">
    <img src={selectedProduct.thumbnail} alt={selectedProduct.title} />
    </div>
    <div className="col-sm-6">
      <div>
        <p>{selectedProduct.description}</p>
      <p>Price: ${selectedProduct.price}</p>
      <p>Discount Percentage: {selectedProduct.discountPercentage}</p>
      <p>Rating: {selectedProduct.rating}</p>
      <p>Stock: {selectedProduct.stock}</p>
      <p>Tags: {selectedProduct.tags.join(", ")}</p>
 
         <button id='btn' > Buy Now</button>
         <button id='btn'style={{margin:20,}}> Add Card</button>  
      </div>  
    </div>
    <div className="col-sm-1">
    <Link to="/" className="buyx" style={{ height:20, 
              backgroundColor: "#dc3545",
              border: "none",
              color: "white",
              borderRadius: 4,
              cursor: "pointer",
       }} >X</Link>
    </div>
  </div>
</div>
    </div>

  );
}

export default Buynow;
 

 