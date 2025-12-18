import { useState } from 'react';
import Items from './Items';

const FoodItems = ({items}) => {
  const [activeItem,setActiveItem]=useState([])
  let onBuyButton =(item,e)=>{
    let newItems=[...activeItem,item];
    setActiveItem(newItems);
  }
  return (
    <>
      <ul className="list-group">
        {items.map((item) => (
          <Items key={item}
           foodItems={item} 
           bought={activeItem.includes(item)}
           handleBuyButton={(e)=> {onBuyButton(item, e)
            confirm(` Do you want to buy ${item}`);
          }}>
            
          </Items>
        ))}
        
      </ul>
    </>
  );
}

export default FoodItems;
