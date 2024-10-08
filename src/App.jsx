import Login,{Profile,Setting, UserKey} from './UserComponent'

function App() {
  return (
    <div>
      <h1>Importing and Exporting Components</h1>
      <Login />
      <Profile />
      <Setting />
      <h1>{UserKey}</h1>
    </div>

  )
}


export default App;