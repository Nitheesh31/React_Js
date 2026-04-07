import React, { useEffect, useState } from 'react'

const App = () => {

  const[count,setCount]=useState(0)

  useEffect(()=>{ //side effect of useState
    document.title=`${count}`
    console.log("hello");
  },[count])

  function hand(){
    setCount(count+1)
  }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={hand}>Increment</button>
    </div>
  )
}

export default App

