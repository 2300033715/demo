import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [role, setRole] = useState("Student");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (role === "Student") navigate("/student");
    else if (role === "Teacher") navigate("/teacher");
    else if (role === "Parent") navigate("/parent");
  };

  return (
    <div style={{ 
      display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#007bff"
    }}>
      <div style={{
        background: "#fff", padding: "30px", borderRadius: "15px", width: "350px", textAlign: "center"
      }}>
        <h2>Student Report System</h2>

        <select onChange={(e) => setRole(e.target.value)} style={{ width: "100%", padding: "10px", marginTop: "15px" }}>
          <option>Student</option>
          <option>Teacher</option>
          <option>Parent</option>
        </select>

        <input type="text" placeholder="Enter name" style={{ width: "100%", padding: "10px", marginTop: "15px" }} />

        <input type="password" placeholder="Enter password" style={{ width: "100%", padding: "10px", marginTop: "15px" }} />

        <button onClick={handleLogin} style={{ width: "100%", padding: "12px", marginTop: "20px", background: "#003366", color: "white", borderRadius: "10px" }}>
          Login
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
