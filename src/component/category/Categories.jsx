import { Suspense, useEffect } from "react";
import AddCategory from "./AddCategory";
import getSkills from "../../services";
import { use } from "react";

function Categories() {
    return (
        <div>
            <div className="flex justify-between ">
                <div>
                    <h1 className=" text-2xl text-purple-700">Categories</h1>
                    <Suspense fallback="loading...">
                        <DisplaySkills skills={getSkills()} />
                    </Suspense>
                </div>
                <div>
                    <AddCategory />
                </div>
            </div>
        </div>
    )
}

function DisplaySkills({ skills }) {
    let data = use(skills);
    console.log(data);
    return (
        <div>
        {
            data?.map((skill)=>(
                <div key={skill.id} >{skill.name}</div>
            ))
        }
        </div>
    )
}

export default Categories;