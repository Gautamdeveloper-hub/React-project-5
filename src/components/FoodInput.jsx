import React from "react";
import style from "./foodInput.module.css";
const FoodInput = ({ handleOnkeydown }) => {
  return (
    <>

        <input
          className={style.input}
          type="text"
          placeholder="Enter Food Items here."
          onKeyDown={handleOnkeydown}/>
        {/* <button id="submit-list" className={style.button}>Submit</button>
       */}
       
    </>
  );
};

export default FoodInput;
