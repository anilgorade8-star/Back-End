import React from 'react'
import './App.css'
import { useState } from 'react'

function App() {

  const [tittle, setTittle] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(tittle)
    setTittle("")

  }

  return (
    <>
      <form>
        <input type='text' placeholder='Enter-your-name' value={tittle} onChange={(e) => { setTittle(e.target.value) }} ></input>
        <button onClick={handleSubmit}>Submit</button>

      </form>
    </>
  )
}

export default App
