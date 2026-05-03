import React from "react";
import Card from "./components/Card";
import Navbar from "./components/Navbar";

const App = () => {

  const name = `Anil Gorade`
  return (
    <>
      <div className="app">
        <Navbar />
        <Card />
      </div>
    </>
  )
}

export default App