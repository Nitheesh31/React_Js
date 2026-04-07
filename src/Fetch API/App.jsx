import React, { useEffect, useState } from 'react'
import "./App.css"

const App = () => {

  const[data,setData]=useState([])
  
useEffect(()=>{
   fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
   .then((res)=>res.json())
   .then((d)=>setData(d.categories))
},[])//avoid rerendering use[] only one time render


  return (
    <div>
      {
        data.map((item,index)=>{
           return(
            <div>
            <img src={item.strCategoryThumb}/>
            <p>{item.strCategory}</p>
           </div>
           )
        })
      }
    </div>
  )
}

export default App

