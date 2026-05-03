import React, { useState } from 'react'
import './App.css'

function App() {
  const [value, setValue] = useState(0)

  function inc() {
    setValue(value + 1)
  }

  function dec() {
    setValue(value - 1)
  }

  return (
    <>
      <div style={{ backgroundColor: value >= 0 ? 'green' : 'red' }}>
        {value}
      </div>
      <button onClick={inc}>Inc</button>
      <button onClick={dec}>Dec</button>
    </>
  )
}

export default App