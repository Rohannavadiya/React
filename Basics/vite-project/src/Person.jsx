import React from 'react'

const Person = () => {
     const name="Rohan";
    const age=20;
    const person = {
        name:"rohan",
        age:20
    }
  return (
   <>
    <div>
        <div>{person.age}</div>
    </div>
    <div></div>
    </>
  )
}

export default Person