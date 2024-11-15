
import { useRef, useState } from "react"
import User from "./User"

function App() {
  const input = useRef(null);

  const updateData = () => {
    input.current.focus()
  }
  return (
    <>
      <h1>Call Parent component Function from child component</h1>
      <User ref={input} />
      <button onClick={updateData}>Update InputBox</button>

    </>
  )
}

export default App
