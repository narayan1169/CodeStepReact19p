import { createElement } from "react" 
function App() {
// const userName="Anil sidhu";
// let x=20;
// let y=30;
//   return (
//     <>
//       <h1> {userName}</h1>
//       <h1>{10+20+30}</h1>
//       <h1>{x*y}</h1>
//       <button onClick={()=>alert("hello")}>Click</button>

//     </>
//   )

return createElement("div",{id:"rootDiv"},createElement("h1",{class:'h1tag'},"Heading tag"));
// return(
//   <div className="rootOther">Hello other</div>
// )
}

export default App
