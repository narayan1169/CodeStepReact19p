import User from "./User"
import Wrapper from "./Wrapper"

function App() {
  return (
    <div>
      <h1>Props in React Js</h1>
      <Wrapper color="orange">
      <h1>Hello Everyone</h1>
      </Wrapper>

      <Wrapper color="blue">
      <h1>Hello Anil</h1>
      </Wrapper>

      <Wrapper>
      <h1>Hello Admin</h1>
      <h2 style={{color:'red'}}>Please login</h2>
      </Wrapper>
      {/* <User name="Anil sidhu" />
      <User name="sam" />

      <User  name="bhasker"  />
      <User  />
      <User  /> */}

    </div>
  )
}

export default App
