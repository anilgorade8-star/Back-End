import React from 'react'
import axios from 'axios'
import './App.css'
import { useState } from 'react'

function App() {

  const [data, setData] = useState([]);

  async function Getdata() {

    const response = await axios.get('https://picsum.photos/v2/list');

    setData(response.data);


  }
  return (
    <>
      <button onClick={Getdata}>Get Data</button>
      {
        data.map((item) => {
          return (
            <h1>{item.author}</h1>
          )
        })
      }
    </>
  )
}

export default App
