import College from "./College"
import Student from "./Student"
import User from "./User"

function App() {
 let user1={
  name:"Anil sidhu",
  age:29,
  email:"anil sidhu"
 }

 let students=['anil','sam','peter','bruce']
  return (
    <div>
      <h1>Props in React Js</h1>
      <hr />
      <College />
      <hr />
      {/* <User name={name} age={age} /> */}
      <User info={user1} />
<hr />
      <Student student={students[0]} />
      <Student student={students[1]} />
      <Student student={students[2]} />
      <Student student={students[3]} />


    </div>
  )
}

export default App
