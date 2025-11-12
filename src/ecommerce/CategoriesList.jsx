import React,{useContext} from 'react'
import {MyData} from './App'
import { Navigate } from 'react-router-dom';
  const CategoriesList = () => {
    const { categories, setSelectedCategory, selectedCategory } =
      useContext(MyData);
  
    return (
      <div>
        <div className='cate'>
          {categories.map((cat) => (
            <div className='category' key={cat} >
              <button className='btn2'
                style={{
                  padding: "8px 16px",
                  backgroundColor: selectedCategory === cat ? "#007bff" : "#eee",
                  color: selectedCategory === cat ? "white" : "black",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",  }}
                onClick={() => {setSelectedCategory(cat)}} >
               {cat}
              </button>
           
            </div>
          ))}
        </div>
      </div>
    );
  };
  
export default CategoriesList
