import React from "react"

function App(){
  return(
      React.createElement('div',{id:"app"},
        React.createElement('h1',{},"Hello"),
          React.createElement('h1',{},"Nivi")
        )
      )
}
export default App