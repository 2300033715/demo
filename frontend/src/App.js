import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage from "./components/LoginPage";
import StudentDashbord from "./components/StudentDashbord";
import TeacherDashbord from "./components/TeacherDashbord";
import ParentDashbord from "./components/ParentDashbord";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/student" element={<StudentDashbord />} />
        <Route path="/teacher" element={<TeacherDashbord />} />
        <Route path="/parent" element={<ParentDashbord />} />
      </Routes>
    </Router>
  );
}

export default App;
