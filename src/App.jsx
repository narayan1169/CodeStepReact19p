import { useState } from "react";

function App(){
  
  sum();
  return(
    <div>
      <h1>First Component </h1>
      <Colors />
    </div>

  )
}

function Colors(){
  return <h1>Red Colors</h1>
}

function sum(){
  return 10+10;
}

export default App;