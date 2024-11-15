import User from "./User"

function App() {


const displayName=(name)=>{
  alert(name)
}

const getUser=()=>{
  alert("get user function called")
}
  return (
    <>
     <h1>Call Parent component Function from child component</h1>
     <User  displayName={displayName} name="anil" onClick={getUser} />
     <User  displayName={displayName} name="sam" onClick={getUser}/>
     <User  displayName={displayName} name="peter" onClick={getUser}/>
     <User  displayName={displayName} name="bruce" onClick={getUser}/>
     <User  displayName={displayName} name="bruce" onClick={getUser}/><User  displayName={displayName} name="bruce" onClick={getUser}/>
     <User  displayName={displayName} name="bruce" onClick={getUser}/>
     <User  displayName={displayName} name="bruce" onClick={getUser}/>
     <User  displayName={displayName} name="bruce" onClick={getUser}/>
     
  
    </>
  )
}


export default App
