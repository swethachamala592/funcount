import React, { useState } from 'react'

function Funcount() {
   const[count,setCount]= useState(0)
   function inc(){
    setCount(count+1)
   }
   const dec=()=>{
    if(count>0)
    setCount(count-1)
   }
   const rst=()=>{
    setCount(0)
   }
  return (
    <div>
     <h1>Funcount:{count}</h1>
     <button onClick={inc}>Increment</button> 
     <button onClick={dec}>Decrement</button>
     <button onClick={rst}>Reset</button>
    </div>
  )
}

export default Funcount
