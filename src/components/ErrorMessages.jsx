import React from 'react'
import style from './Error.module.css';

const ErrorMessages = ({items}) => {
 
  return <>
  {items.length === 0 && <h4 className={style.message} >No Food Items Available</h4>}
  </>
}

export default ErrorMessages
