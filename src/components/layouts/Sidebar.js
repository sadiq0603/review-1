import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {

  const style = {
    width: "250px",
    background: "#0f172a",
    color: "white",
    height: "100vh",
    padding: "20px"
  };

  return (

    <div style={style}>

      <h2>OutcomeAI</h2>

      <Link to="/admin">Dashboard</Link><br/><br/>

      <Link to="/admin/students">Students</Link><br/><br/>

      <Link to="/admin/assessments">Assessments</Link>

    </div>

  );

}

export default Sidebar;