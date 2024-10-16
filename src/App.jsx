import { useState } from "react"

function App() {

  const [count,setCount]=useState(0)
  return (
    <div>
      <h1>{count}</h1>
     <h1>Ternary Operator</h1>
     <button onClick={()=>setCount(0)}>Reset</button>
     <button onClick={()=>setCount(count+1)}>Increment</button>
     <button onClick={()=> count>=1 && setCount(count-1)}>Decrement </button>
     <button onClick={()=>setCount(count+2)} >Increment by 2 </button>
    </div>
  )
}

export default App
