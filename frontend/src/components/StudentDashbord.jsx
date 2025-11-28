import React from "react";
import StudentApp from "./StudentApp";

export default function StudentDashbord() {
  return (
    <div style={{ padding: "30px", fontFamily: "Poppins" }}>
      <h1 style={{ textAlign: "center" }}>🎓 Student Dashboard</h1>
      <StudentApp />
    </div>
  );
}
