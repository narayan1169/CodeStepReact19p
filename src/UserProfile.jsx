import style from './css/UserProfile.module.css'
function UserProfile() {
    return (
        <div>
          
            <div className={style.card}>
                <img className={style.img} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
                <div className={style.textWrap}>
                    <h4>Anil Sidhu</h4>
                    <p>Software developer</p>
                </div>
            </div>
        </div>
    )
}

export default UserProfile;