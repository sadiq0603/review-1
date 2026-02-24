import React from "react";

function Button({ text, onClick }) {

  return (

    <button
      onClick={onClick}
      style={{
        padding: "10px",
        background: "#2563eb",
        color: "white",
        border: "none"
      }}
    >

      {text}

    </button>

  );

}

export default Button;