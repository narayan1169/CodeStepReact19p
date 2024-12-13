import { BrowserRouter, Routes, Route ,Link, NavLink} from "react-router";
import Home from "./Home";
import About from "./About";

export default function App() {

  return (
    <div>
    <NavLink to="/">Home</NavLink>
    <NavLink to="/about">About</NavLink>

      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />

    </Routes>
   
    </div>
  )

}








