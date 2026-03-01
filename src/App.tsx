import React from 'react'

const App = () => {

  const counter = ()=>{
    console.log("counter function");
    console.log("hi");
  }


  return (
    <div>
      <button onClick={counter}>counter function</button>
    </div>
  )
}

export default App