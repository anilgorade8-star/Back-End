import React, { useState } from 'react'
import './App.css'

function App() {

  const [style, setStyle] = useState({})

  function move(e) {
    setStyle({
      position: 'absolute',
      left: e.clientX + 'px',
      top: e.clientY + 'px',
      transform: 'translate(-50%, -50%)',
      transition: "1s linear"


    })
  }

  return (
    <div onMouseMove={move} style={{ height: '100vh' }}>
      <h1 style={style}>Hi Anil</h1>
    </div>
  )
}

export default App