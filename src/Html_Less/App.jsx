import "./App.less"

const App=()=>{
  return(
    <>
    <div className="App">
      <form className="form">
        <h1>Login Page</h1>
        <input type="email" placeholder="Enter your email"/>
        <input type="password"placeholder="Enter your Passworrd" />
        <button>Submit</button>
      </form>
    </div>
    </>
  )
}
export default App
