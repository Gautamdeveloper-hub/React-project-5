import React from 'react'
import Styles  from "./Item.module.css";
const Items = ({foodItems,bought, handleBuyButton}) => {
  // const handleBuyButtonClicked=(e)=>{
  //   console.log(e)
  //   confirm(`Confirm, Do you want to buy ${foodItems}`);
  //   // alert(`You have bought ${foodItems}`)
  // }
  return (
    <>
      <li className={`${Styles.KgItem} list-group-item ${bought && 'active'} `}>
        <span className={Styles.AgSpan}> {foodItems} </span>
        <button className={`${Styles.button} btn btn-info`}onClick={handleBuyButton}>Buy</button>
      </li>
    </>
  );
}

export default Items
