import React from 'react'
import './App.css';
import FoodItems from './components/FoodItems';
import ErrorMessages from './components/ErrorMessages';
import"bootstrap/dist/css/bootstrap.min.css";
const App = () => {

 let foodItems = ["gheu", "Rice", "Honey", "Fruits", "Vegetables"];


  return (  
    <>
      <h3 className='food-heading'>Healthy Food</h3>
      <ErrorMessages items={foodItems}></ErrorMessages>
      <FoodItems items={foodItems}></FoodItems>
    </>
  );
}

export default App;
