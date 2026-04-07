import React, { useState } from 'react'

const App = () => {
 
    const Data=[
        {id:1,name:"Nivi",age:21,DOB:'31-03-2005'},
        {id:2,name:"Keerthi",age:20,DOB:'25-06-2005'}
]
const[data,setData]=useState(Data)

function clear(){
    setData([])
}
    
  return (
    <div>
        <h1>{data.length}Happy Birthday</h1>
        {
            data.map((item,index)=>{
                return(
                    <div>
                        {item.name}
                        {item.age}
                    </div>
                )
            })
        }
      <button onClick={clear}>Clear</button>
    </div>
  )
}

export default App

