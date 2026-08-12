import React, { useState } from 'react';

const Counter = () => {
    const [count,setCount]=useState(100);
    const [product, setproduct] = useState('second')
    const [arr, setarr] = useState([10,20,30])
    const [obj, setobj] = useState({
        name:'aef',
        age:35
    })
    const incresBy1=()=>{
        
        // count++;
        setCount(count+1);
        console.log(count);
    };
    const decreseBt1=()=>{
        // count--;
        setCount(count-1);
        console.log(count);
    };
  return (
    <div>
        <h1>{count}</h1>
<button onClick={incresBy1}>Increse</button>
<button onClick={decreseBt1}>Decrese</button>
<h1>{obj.age}</h1>
    </div>
  )
}

export default Counter