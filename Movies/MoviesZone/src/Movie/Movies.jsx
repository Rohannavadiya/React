import React, { useState } from "react";
import { movies } from "./data.js";

const Movies = () => {
  const [movieList, setmovieList] = useState(movies);
  const filterByCategory = (cat) => {
    setmovieList(movies.filter((data) => data.category == cat));
  };
  return (
    <>
      <div
        className="my-3 text-center"
        style={{ width: "1000px", margin: "auto" }}
      >
        <button
          type="button"
          onClick={() => setmovieList(movies)}
          className="btn btn-outline-primary mx-3"
        >
          All
        </button>
        <button
          type="button"
          onClick={() => filterByCategory("Action")}
          className="btn btn-outline-primary mx-3"
        >
          Action
        </button>
        <button
          type="button"
          onClick={() => filterByCategory("Thriller")}
          className="btn btn-outline-light mx-3"
        >
          Thriller
        </button>
        <button
          type="button"
          onClick={() => filterByCategory("Animation")}
          className="btn btn-outline-danger mx-3"
        >
          Animation
        </button>
        <button
          type="button"
          onClick={() => filterByCategory("Horror")}
          className="btn btn-outline-warning mx-3"
        >
          Horror
        </button>
        <button
          type="button"
          onClick={() => filterByCategory("Drama")}
          className="btn btn-outline-info mx-3"
        >
          Drama
        </button>
        <button
          type="button"
          onClick={() => filterByCategory("Sci-Fi")}
          className="btn btn-outline-light mx-3"
        >
          Sci-Fi
        </button>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          textAlign: "center",
          width: "1300px",
          margin: "auto",
          marginTop: "1.5rem",
        }}
      >
        {movieList.map((data) => (
          <div key={data.id} style={{ maxWidth: "290px", textAlign: "center" }}>
            <div style={{ padding: "10px" }} className="hover_effect">
              <img
                src={data.poster_path}
                alt="no-img"
                style={{
                  width: "200px",
                  borderRadius: "10px",
                  border: "1px solid yellow",
                  height: "280px",
                }}
              />
            </div>
            <h5>{data.title}</h5>
            <p>{data.release_date}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Movies;
