const Child = ({nam,ag,darkmode})=>{
    return(
        <div>
            <h1>My name is {nam} and my age is{ag}</h1>
            <button onClick={darkmode}>Dark</button>
        </div>
    )

}
export default Child