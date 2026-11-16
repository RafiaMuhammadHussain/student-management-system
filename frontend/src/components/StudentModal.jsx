import { useState } from "react";
import "./StudentModal.css";

function StudentModal({ student, onClose, onSave }) {
  // If a student is passed, we are editing. Otherwise we are adding.
  const [form, setForm] = useState(
    student || {
      name: "",
      email: "",
      phone: "",
      course: "Web Development",
      status: "Active",
    }
  );

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>{student ? "Edit Student" : "Add New Student"}</h2>

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Student name"
            required
          />

          <label>Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="example@gmail.com"
            required
          />

          <label>Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="03xx xxxxxxx"
            required
          />

          <label>Course</label>
          <select name="course" value={form.course} onChange={handleChange}>
            <option>Web Development</option>
            <option>Graphic Designing</option>
            <option>App Development</option>
            <option>Python</option>
            <option>Digital Marketing</option>
          </select>

          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <div className="modal-buttons">
            <button type="button" className="modal-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="modal-save">
              {student ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentModal;