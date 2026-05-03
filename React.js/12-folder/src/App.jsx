import React from 'react'
import './App.css'

function App() {

  const name = localStorage.getItem('user')
  console.log(name)

  return (
    <>
      <div className="App">
        <h1>Hello World</h1>
      </div>
    </>
  )
}

export default App
