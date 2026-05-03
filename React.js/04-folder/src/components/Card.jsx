// import Apply from "./Apply.jsx"


function Card(props) {

    return (
        <>
            <div className="card">
                <img src={props.img} alt="Photo"></img>
                <div>
                    <h2>{props.name}</h2>
                    <p>{props.time}</p>
                </div>

                <h1>{props.role}</h1>
                <p>{props.pt}</p>
                <p>{props.ft}</p>

                <div className="apply">
                    <h2 className="pay">{props.money}</h2>
                    <button>Apply</button>
                </div>
            </div>

        </>
    )


}

export default Card;