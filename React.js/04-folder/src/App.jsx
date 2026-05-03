import './App.css'
import Card from './components/Card.jsx'

function App() {

  return (
    <>
      <div className="parent">

        <Card name="Amazon" role="Senior UI UX Designer" pt="Part-Time" money="$1000" img="https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png" />
        <Card name="Google" role="Frontend Developer" pt="Part-Time" money="$1000" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVZEZ6fa7bPwCI4HE5583rhd3qiFNmf6kiPg&s" />
        <Card name="Dribbble" role="Backend Developer" pt="Part-Time" money="$1000" img="https://static.vecteezy.com/system/resources/previews/018/910/729/non_2x/dribbble-logo-dribbble-icon-free-free-vector.jpg" />
        <Card name="Figma" role="System Design" pt="Part-Time" money="$1000" img="https://blog.greggant.com/images/posts/2019-04-25-figma/Figma.png" />
        <Card name="Airbnb" role="DevOps Engineer" pt="Part-Time" money="$1000" img="https://news.airbnb.com/wp-content/uploads/sites/4/2021/07/2014_July@2X.jpg?w=616" />
        <Card name="Apple" role="Machine Learning Engineer" pt="Part-Time" money="$1000" img="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" />


      </div>
    </>
  )
}

export default App
