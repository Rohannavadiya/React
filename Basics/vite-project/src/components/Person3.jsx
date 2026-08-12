import React from "react";
import './Person3.css'

const Person3 = ({ name, age, bul }) => {
    const obj ={
        backgroundColor:'blue',
        padding:'15px',
        margin:'15px',
        borderRadius:'10px',
        border:'2px solid gray'
    }
  return (
    // <div style={{
    //     backgroundColor:"gray",
    //     padding:"10px"
    // }}>
    <div // style={obj}
    className="rohan" >
      <h1>Name={name}</h1>
      <h3>{age > 18 ? <h1>you can drive</h1> : <h1>you can not drive</h1>}</h3>
    </div>
  );
};

export default Person3;
