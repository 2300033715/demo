import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function StudentApp() {

  const navigate = useNavigate();
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:9090/api/students")
      .then(res => setStudents(res.data));
  }, []);

  const handleLogout = () => {
    navigate("/"); // redirects to login page
  };

  return (
    <div style={container}>
      <h2 style={title}>📘 Student Dashboard</h2>

      {students.length === 0 && (
        <p style={{ textAlign: "center", color: "gray" }}>No student record found.</p>
      )}

      {students.map(student => (
        <div key={student.id} style={card}>
          <h3 style={{ color: "#0047ab" }}>{student.name} ({student.roll})</h3>

          <p><strong>Marks:</strong> {student.marks}</p>
          <p><strong>Grade:</strong> {student.grade}</p>

          <div style={box}>
            <h4>📊 Attendance</h4>
            <p>Present Days: 42 / 45 (93%) ✔</p>
          </div>

          <div style={box}>
            <h4>📅 Exam Timetable</h4>
            <p>Maths — 10 Feb</p>
            <p>Science — 12 Feb</p>
            <p>English — 14 Feb</p>
          </div>
        </div>
      ))}

      <button onClick={handleLogout} style={logoutBtn}>🚪 Logout</button>
    </div>
  );
}

// ------------ Styles ------------

const container = {
  width: "80%",
  margin: "auto",
  fontFamily: "Poppins",
  marginTop: "20px"
};

const title = {
  textAlign: "center",
  fontSize: "30px",
  color: "#003f88",
  marginBottom: "20px"
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  marginBottom: "20px"
};

const box = {
  background: "#eef6ff",
  padding: "10px",
  borderRadius: "8px",
  marginTop: "10px"
};

const logoutBtn = {
  display: "block",
  margin: "30px auto",
  background: "#ff5252",
  padding: "12px 25px",
  borderRadius: "10px",
  fontSize: "18px",
  color: "white",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold"
};
