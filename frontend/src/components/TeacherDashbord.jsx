import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function TeacherDashboard() {

  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", roll: "", marks: "", grade: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    axios.get("http://localhost:9090/api/students")
      .then(res => setStudents(res.data));
  };

  const handleSubmit = () => {
    if (!form.name || !form.roll || !form.marks || !form.grade) return;

    if (editId) {
      axios.put(`http://localhost:9090/api/students/${editId}`, form).then(() => {
        resetForm();
        loadStudents();
      });
    } else {
      axios.post("http://localhost:9090/api/students", form).then(() => {
        resetForm();
        loadStudents();
      });
    }
  };

  const resetForm = () => {
    setForm({ name: "", roll: "", marks: "", grade: "" });
    setEditId(null);
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:9090/api/students/${id}`).then(loadStudents);
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditId(student.id);
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>👩‍🏫 Teacher Dashboard</h1>

      <div style={formCard}>
        <h2>{editId ? "✏ Edit Student" : "➕ Add Student"}</h2>

        <input style={inputStyle} placeholder="Name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input style={inputStyle} placeholder="Roll Number"
          value={form.roll} onChange={(e) => setForm({ ...form, roll: e.target.value })} />

        <input style={inputStyle} type="number" placeholder="Marks"
          value={form.marks} onChange={(e) => setForm({ ...form, marks: e.target.value })} />

        <input style={inputStyle} placeholder="Grade"
          value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} />

        <button onClick={handleSubmit} style={btnAdd}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <h2 style={{ color: "white" }}>📋 Student Records</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Roll</th><th>Marks</th><th>Grade</th><th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.roll}</td>
              <td>{s.marks}</td>
              <td>{s.grade}</td>
              <td>
                <button style={editBtn} onClick={() => handleEdit(s)}>Edit</button>
                <button style={deleteBtn} onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleLogout} style={logoutBtn}>🚪 Logout</button>
    </div>
  );
}

// ---------- Styles ----------

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #1e3c72, #2a5298)",
  padding: "30px",
  textAlign: "center",
  fontFamily: "Poppins"
};

const titleStyle = { color: "white", fontSize: "40px", fontWeight: "700" };

const formCard = {
  background: "white",
  padding: "20px",
  width: "450px",
  margin: "20px auto",
  borderRadius: "12px",
  boxShadow: "0px 6px 20px rgba(0,0,0,0.15)",
};

const inputStyle = {
  width: "90%",
  padding: "10px",
  margin: "10px 0",
  border: "1px solid #ccc",
  borderRadius: "8px"
};

const btnAdd = {
  width: "100%",
  background: "#ffd600",
  padding: "12px",
  cursor: "pointer",
  border: "none",
  borderRadius: "10px",
  fontWeight: "bold",
  fontSize: "18px"
};

const tableStyle = {
  width: "80%",
  margin: "20px auto",
  background: "white",
  borderRadius: "10px",
  overflow: "hidden"
};

const editBtn = {
  background: "#00c853",
  padding: "6px 10px",
  color: "white",
  border: "none",
  marginRight: "8px",
  borderRadius: "6px",
  cursor: "pointer"
};

const deleteBtn = {
  background: "#ff1744",
  padding: "6px 10px",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const logoutBtn = {
  marginTop: "30px",
  background: "#ff5252",
  padding: "12px 25px",
  fontSize: "18px",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
};
