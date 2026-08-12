import React, { useState } from "react";
import { useEffect } from "react";

const UseEffect = () => {
  const [Counter, setCounter] = useState(0);
  useEffect(() => {
    document.title = Counter;
    console.log("UesEffect is running");
  }, [Counter]);
  return (
    <div>
      <h1>{Counter}</h1>
      <button onClick={() => setCounter(Counter + 1)}>Increase</button>
      <button onClick={() => setCounter(Counter - 1)}>Decrease</button>
    </div>
  );
};

export default UseEffect;
