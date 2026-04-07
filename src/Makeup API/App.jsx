import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {

   const[data,setData]=useState([])
   const[search,setSearch]=useState('')
   const[debounces,setDebounces]=useState('')
   
   useEffect(()=>{
    fetch("http://makeup-api.herokuapp.com/api/v1/products.json")
    .then(res=>res.json())
    .then(d=>setData(d))
   },[])
   
   useEffect(()=>{
          let timer=setTimeout(()=>{
            setDebounces(search)
          },1000)

          return()=>{
            clearTimeout(timer)
          }
   },[search])

   return (
    <div className='App'>
      <h1 className='title'>Makeup Products</h1>
      <input placeholder='Search' onChange={(e)=>setSearch(e.target.value)} />

      <div className='grid'>
        {
          data.filter((item,index)=>item.name.toLowerCase().includes(debounces.toLowerCase()))
          .map((item,index)=>{
            return(
              <div className='card' key={item.id}>
                <img src={item.api_featured_image} />
                <div className='card-body'>
                  <h3>{item.name}</h3>
                  <p className='price'>${item.price}</p>
                </div>
              </div>
            )
          })

        }
      </div>
    </div>

  )
}

export default App

