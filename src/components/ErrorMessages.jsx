import React from 'react'

const ErrorMessages = ({items}) => {
 
  return <>
  {items.length === 0 && <h2>No Food Items Available</h2>}


  </>
}

export default ErrorMessages
