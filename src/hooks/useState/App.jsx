import React, { useState } from 'react'

const App = () => {
 
   const[state,setState]=useState(0)

   function handle(){
    setState(state+1)
   }
     function handleback(){
    setState(state-1)
   }

  return (
    <div>
      <h1>{state}</h1>
      <button onClick={handle}>Click</button>
      <button onClick={handleback}>Click</button>
    </div>
  )
}

export default App
