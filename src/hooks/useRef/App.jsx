import React, { useRef } from 'react'

const App = () => {

  const inputRef = useRef()

  function handle() {
    inputRef.current.focus()
  }


  return (
    <div>
      <input ref={inputRef} />
      <button onClick={handle}>Search</button>

    </div>
  )
}

export default App

