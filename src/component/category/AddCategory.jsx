import { useActionState } from "react";

function AddCategory() {

    const addToCart=(x,y)=>{
        const result =  submitForm(formData);

        console.log(x,y);
        
    }
    const [message, formAction, isPending] = useActionState(addToCart, null);


    return (
        <div>
            <div className="flex justify-between ">
                <h1 className=" text-2xl text-purple-700">Categories</h1>
                <div className=" flex ">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8C1AF6"><path d="M200-120q-33 0-56.5-23.5T120-200v-160h80v160h560v-560H200v160h-80v-160q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm220-160-56-58 102-102H120v-80h346L364-622l56-58 200 200-200 200Z" /></svg>
                    <span className=" text-purple-700">Go to Category</span></div>
            </div>
            <div className=" text-center bg-purple-50 w-120 m-auto mt-10 p-5">
                <form action={formAction}>
                    <div>
                        <input name="apple" className="border-1 border-purple-600 rounded-xs h-8 p-2 m-2 w-100" type="text" placeholder="enter category name" />
                    </div>
                    <div>
                        <input className="border-1 border-purple-600 rounded-xs h-8 p-2 m-2 w-100" type="text" placeholder="enter sub category name speared with common" />
                    </div>
                    <div>
                        <button className="border-1 border-purple-600 rounded-xs h-8 w-20 m-2">Add </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddCategory;