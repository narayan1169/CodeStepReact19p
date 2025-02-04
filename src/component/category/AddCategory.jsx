import { useActionState } from "react";

function AddCategory() {

    const addToCart = async (prevData, formData) => {
        let name = formData.get('skill');
        if (!name) {
            return { error: true, message: 'Please enter valid value' }
        } else {
            await fetch('http://localhost:3000/skills', {
                method: 'POST',
                body: JSON.stringify({ name })
            })
            return { error: false, message: 'category added' }
        }
    }
    const [message, formAction, isPending] = useActionState(addToCart, null);


    return (
        <div>
            <div className="flex justify-between ">
                <h1 className=" text-2xl text-purple-700">Add Skills</h1>

            </div>
            <div className=" text-center bg-purple-50 m-auto mt-10 p-5">
                <form action={formAction}>
                    <div>
                        <input name="skill" className="border-1 border-purple-600 rounded-xs h-8 p-2 m-2 " type="text" placeholder="enter category name" />
                        <button disabled={isPending} className="border-1 border-purple-600 rounded-xs h-8 w-20 m-2 disabled:text-pink-50">Add

                        </button>
                    </div>



                </form>
            </div>
        </div>
    )
}

export default AddCategory;