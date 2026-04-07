import Child from './Child'

const App=()=>{
  const name="Darlaa"
  const age="20"

  function  dark(){
    document.body.style.background="black";
    document.body.style.color="white";
    
  }
  return(
    <div>
      <Child nam={name} ag={age}darkmode={dark}/>
    </div>
  )
}
export default App