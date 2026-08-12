import React, { useEffect, useState } from "react";

const Fetch_API = () => {
  const [apiData, setApiData] = useState([]);
  useEffect(() => {
    const fetchDataFromAPI = async () => {
      const api = await fetch("https://jsonplaceholder.typicode.com/todos");
      const data = await api.json();
      setApiData(data);
      console.log("My data : ", data);
    };
    fetchDataFromAPI();
  }, []);
  return (
    <div>
      {apiData.map((data) => (
        <div
          key={data.id}
          style={{
            backgroundColor: "rgb(10,5,69)",
            margin: "10px",
            border: "2px solid yellow",
            borderRadius: "0%",
            textAlign:'center'
          }}
        >
          <h3>{data.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default Fetch_API;
