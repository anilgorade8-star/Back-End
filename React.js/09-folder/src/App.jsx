import { useState } from 'react'
import React from 'react'
import './App.css'


const App = () => {
  const [click, setClick] = useState(0)

  const handleBtnClick = () => {
    setClick(p => p + 1)
  }

  return (
    <div className="container">
      <div className="card">
        <h1>{click}</h1>
        <button className="primary-button" onClick={handleBtnClick}>
          Increment
        </button>
      </div>
    </div>
  )
}

export default App
