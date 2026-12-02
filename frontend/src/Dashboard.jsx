import { useState, useEffect } from "react";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./api";
import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import StudentCard from "./components/StudentCard";
import StudentModal from "./components/StudentModal";
import "./App.css";

function Dashboard({ user, onLogout }) {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editStudent, setEditStudent] = useState(null);

  // Load students from the backend
  function loadStudents() {
    getStudents(search)
      .then((data) => setStudents(data))
      .catch((err) => console.log(err));
  }

  // Run on first load and every time the search text changes
  useEffect(() => {
    loadStudents();
  }, [search]);

  function openAddModal() {
    setEditStudent(null);
    setShowModal(true);
  }

  function openEditModal(student) {
    setEditStudent(student);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditStudent(null);
  }

  // Save button: update if editing, add if new
  function handleSave(data) {
    if (editStudent) {
      updateStudent(editStudent._id, data)
        .then(() => {
          closeModal();
          loadStudents();
        })
        .catch((err) => console.log(err));
    } else {
      addStudent(data)
        .then(() => {
          closeModal();
          loadStudents();
        })
        .catch((err) => console.log(err));
    }
  }

  function handleDelete(id) {
    const sure = window.confirm("Are you sure you want to delete this student?");
    if (sure) {
      deleteStudent(id)
        .then(() => loadStudents())
        .catch((err) => console.log(err));
    }
  }

  return (
    <div className="app">
      <Navbar
        search={search}
        setSearch={setSearch}
        onAddClick={openAddModal}
        user={user}
        onLogout={onLogout}
      />
      <StatsCards students={students} />

      {students.length === 0 ? (
        <p className="empty">No students found 🙈</p>
      ) : (
        <div className="grid">
          {students.map((s) => (
            <StudentCard
              key={s._id}
              student={s}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {showModal && (
        <StudentModal
          key={editStudent ? editStudent._id : "new"}
          student={editStudent}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default Dashboard;