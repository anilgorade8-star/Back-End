function Card() {
    const name = "Anil Gorade";
    return (
        <>
            <div className="card">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTagyfhM0o77LzIop2Y-25xIqloI745Gau65w&s" alt="profile" />
                <h1>Hi</h1>
                <h1>{name}</h1>
                <p>
                    Hi, I’m {name}, a Computer Science Engineering student passionate about building modern web applications and learning new technologies.
                </p>
            </div >
        </>
    )
}

export default Card