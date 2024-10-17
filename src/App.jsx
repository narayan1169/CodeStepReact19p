import { useState } from "react"
import College from "./College"
import Student from "./Student"
import User from "./User"

function App() {
  // let userName="Anil sidhu";
  // let age=29;
  // let email="anil@test.com"
  let userObject={
    name:"Anil sidhu",
    age:"29",
    email:"anil@test.com"
  }

  let userObject2={
    name:"Peter ",
    age:"20",
    email:"peter@test.com"
  }

  let userObject3={
    name:"bruce ",
    age:"24",
    email:"bruce@test.com"
  }

  let collegeNames=['IET','DU','IIT','NIT','MIT']
  const [student,setStudent]=useState()
  return (
    <div>
    <h1>Props in React Js</h1>

   { student && <Student name={student} />}
   <button onClick={()=>setStudent("bhasker")}>Update student name</button>
   
    {/* <User name={userName} age={age} email={email}/> */}
    {/* <College name={collegeNames[0]} />
    <College name={collegeNames[1]} />
    <College name={collegeNames[2]} /> */}



    <User user={userObject}/>
    <User user={userObject2}/>
    <User user={userObject3}/>


  

    </div>
  )
}

export default App
