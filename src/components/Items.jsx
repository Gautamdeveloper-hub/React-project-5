import React from 'react'
import Styles  from "./Item.module.css";
const Items = ({foodItems}) => {
  return (
    <>
      <li className={`${Styles.KgItem} list-group-item `}>
        <span className= {Styles.AgSpan}> {foodItems} </span>
      </li>
    </>
  );
}

export default Items
