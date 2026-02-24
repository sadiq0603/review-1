import React from "react";

function Card({ title, value }) {

  return (

    <div style={{
      background: "white",
      padding: "20px",
      margin: "10px",
      boxShadow: "0px 0px 10px gray"
    }}>

      <h3>{title}</h3>

      <h2>{value}</h2>

    </div>

  );

}

export default Card;