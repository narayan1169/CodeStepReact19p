import { NavLink } from "react-router"

function Header() {
    return (
        <nav className="flex justify-between py-5 border-b-2 border-purple-700 px-10">
            <h3 className="text-purple-700 text-2xl">Logo</h3>
            <div className="flex space-x-3 ">
                <NavLink to={"/"} className=" text-purple-700 hover:border-b-1 mx-5">Home</NavLink>
                <NavLink className="text-purple-600 hover:border-b-1 mx-5">Add Question</NavLink>
                <NavLink to={"categories"} className="text-purple-600 hover:border-b-1 mx-5">Category</NavLink>
                <NavLink className="text-purple-600 hover:border-b-1 mx-5">Login</NavLink>
                <NavLink className="text-purple-600 hover:border-b-1 mx-5 ">Sign Up</NavLink>
            </div>

        </nav>


    )
}

export default Header