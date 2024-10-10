function ToDo() {

    function callFun(){
        alert("function called")
    }
    return (
        <div>
            <h1>Anil Sidhu Todos</h1>
            <img
                src="https://fastly.picsum.photos/id/237/250/250.jpg?hmac=tNmO3YWXALG9JM81cghI9nflo3dWc3e5vlNsf_jmKWw"
                alt="Anil Sidhu"
                class="photo"
            />
            <ul>
                <li>Invent new traffic lights</li>
                <li>Rehearse a movie scene</li>
                <li>Improve the spectrum technology</li>
            </ul>
            <button onClick={callFun}>Click Me</button>

        </div>
    )
}

export default ToDo;