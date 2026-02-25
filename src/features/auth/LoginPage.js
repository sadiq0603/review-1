import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {

  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {

    if (role === "admin") {
      if (email === "admin@gmail.com" && password === "123456") {
        navigate("/admin");
      } else {
        alert("Invalid Admin Credentials");
      }
    } else {
      if (email === "student@gmail.com" && password === "123456") {
        navigate("/student");
      } else {
        alert("Invalid Student Credentials");
      }
    }

  };

  return (

    <div style={{
      height: "100vh",
      backgroundImage: "url('/download.png')",
      backgroundSize: "cover",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>

      <div style={{
        background: "rgba(255, 255, 255, 0.95)",
        padding: "40px",
        borderRadius: "15px",
        boxShadow: "0 8px 16px 0 rgba(0,0,0,0.2)",
        width: "300px",
        textAlign: "center"
      }}>

        <h2 style={{ marginBottom: "20px" }}>Login</h2>

        <select onChange={(e) => setRole(e.target.value)} style={{
          width: '100%',
          padding: '10px',
          marginBottom: '20px',
          borderRadius: '5px',
          border: '1px solid #ddd'
        }}>

          <option value="admin">Admin</option>

          <option value="student">Student</option>

        </select>

        <input
          placeholder="Username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '20px',
            borderRadius: '5px',
            border: '1px solid #ddd',
            boxSizing: 'border-box'
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '20px',
            borderRadius: '5px',
            border: '1px solid #ddd',
            boxSizing: 'border-box'
          }}
        />

        <button onClick={login} style={{
          width: '100%',
          padding: '10px',
          border: 'none',
          backgroundColor: '#2563eb',
          color: 'white',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '16px'
        }}>
          Login
        </button>

      </div>

    </div>

  );

}

export default LoginPage;