

const Card = (props) => {

    return (
        <div className='card'>
            <h1>{props.user}</h1>
            <h2>Age:{props.age}</h2>

            <img src={props.Photo} alt='photo'></img>
            <p>Software Engineer</p>
        </div>
    )
}

export default Card
