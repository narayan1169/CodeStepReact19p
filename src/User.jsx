function User({info}){
    console.log(info);
    
    return(
        <div>
            <h1>Name : {info.name}</h1>
            <h1>Age : {info.age}</h1>
            <h1>Age : {info.email}</h1>
        </div>
    )
}

export default User;