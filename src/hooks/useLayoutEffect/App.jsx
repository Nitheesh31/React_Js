import React, { useLayoutEffect, useState, useRef} from 'react'

const App = () => {

  const[text,setText]=useState('InitalText')
  const boxRef=useRef(null)

  useLayoutEffect(()=>{ //Don't want Refresh avoid splish
    if(boxRef.current){
      const boxWidth=boxRef.current.getBoundingClientRect().width
      if(boxWidth>400){
        setText('Darlaa')
      }
      else{
        setText('Nivi')
      }
    }

  })

  return (
    <div ref={boxRef}style={{width:'500px',height:'100px',background:'lightblue'}}>
      <h1>{text}</h1>
    </div>
  )
}

export default App
