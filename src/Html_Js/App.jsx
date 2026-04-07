function App(){
  //Js write above the return page
 let name="React_Js"

 function dark(){
  let body=document.body;
  body.style.backgroundColor="black";
  body.style.color="white";
 }
 function light(){
  let body=document.body;
  document.body.style.backgroundColor="white";
  body.style.color="black";
 }

  return(
    <>
    <h1>Js used in {name}</h1>
    <button onClick={dark}>Dark</button>
    <button onClick={light}>Light</button>
    </>
  )
}
export default App