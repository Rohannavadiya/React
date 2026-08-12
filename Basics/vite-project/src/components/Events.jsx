import React from 'react'

const Events = () => {
    const handleClick = ()=>{
        alert("you cllck the button")
    }
    const addition=(a)=>{
        alert(a+10)
    }
  return (
    <div>
        <h1>Fuck me</h1>
        <button onMouseOver={handleClick}></button>
        <button onClick={()=>addition(10)}>button 2</button>
    </div>
  )
}

export default Events