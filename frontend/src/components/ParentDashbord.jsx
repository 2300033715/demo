import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ParentDashboard() {

  const navigate = useNavigate();
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:9090/api/students")
      .then(res => setStudents(res.data));
  }, []);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>👨‍👩‍👧 Parent Dashboard</h1>

      {students.length === 0 && (
        <p style={{ color: "white", textAlign: "center" }}>No student records found.</p>
      )}

      {students.map(student => (
        <div key={student.id} style={card}>
          <h2 style={{ color: "#0047ab" }}>
            {student.name} ({student.roll})
          </h2>

          <p><strong>Marks:</strong> {student.marks}</p>
          <p><strong>Grade:</strong> {student.grade}</p>

          <div style={infoBox}>
            <h3>📊 Attendance</h3>
            <p>Attendance: 42 / 45 Days (93%) ✔</p>
            <p>Status: Excellent 👍</p>
          </div>

          <div style={infoBox}>
            <h3>📅 Exam Timetable</h3>
            <p>Maths — 10 Feb</p>
            <p>Science — 12 Feb</p>
            <p>English — 14 Feb</p>
          </div>

          <div style={infoBox}>
            <h3>📝 Teacher Remarks</h3>
            <p>⭐ Hardworking and improving every day!</p>
          </div>
        </div>
      ))}

      <button style={logoutBtn} onClick={handleLogout}>🚪 Logout</button>
    </div>
  );
}

// ---------- Styles ----------

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #f2994a, #f2c94c)",
  padding: "30px",
  textAlign: "center",
  fontFamily: "Poppins"
};

const titleStyle = {
  color: "white",
  fontSize: "36px",
  fontWeight: "bold",
  marginBottom: "20px"
};

const card = {
  background: "white",
  width: "60%",
  margin: "20px auto",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
  textAlign: "left"
};

const infoBox = {
  background: "#eef6ff",
  padding: "12px",
  borderRadius: "8px",
  marginTop: "12px"
};

const logoutBtn = {
  marginTop: "30px",
  padding: "12px 30px",
  background: "#d32f2f",
  color: "white",
  fontSize: "18px",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold"
};
