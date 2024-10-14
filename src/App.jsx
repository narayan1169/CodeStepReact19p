import { useState } from "react"


function App() {
 
const [data,setData]=useState(1)
    return (
        <div>
            <h1>Event and function call</h1>
            <h2>{data}</h2>
            <button onClick={()=>setData("banana")}>Banana</button>


        </div>
    )
}

export default App
