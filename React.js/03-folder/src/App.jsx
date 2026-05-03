import React from "react";
import "./App.css";
import Card from "./components/card"

function App() {
  return (
    <div className='parent'>
      <Card user="Anil" age={18} Photo='https://images.unsplash.com/photo-1773240306707-2a07fc569fde?q=80&w=773&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' />
      <Card user="Rohit" age={25} Photo="https://images.unsplash.com/photo-1770723963970-ace02c7db50e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDN8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D" />
      <Card user="Iron-man" age={37} Photo="https://plus.unsplash.com/premium_photo-1764533873501-bee26e5ea0f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDl8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D" />
    </div>
  )
}

export default App