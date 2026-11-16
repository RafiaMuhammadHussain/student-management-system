const Student = require("../models/Student");

// GET all students (with optional search)
function getStudents(req, res) {
  const search = req.query.search || "";

  const filter = search
    ? {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { phone: { $regex: search, $options: "i" } },
          { course: { $regex: search, $options: "i" } },
          { status: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  Student.find(filter)
    .sort({ createdAt: -1 })
    .then((students) => res.json(students))
    .catch((err) => res.status(500).json({ message: err.message }));
}

// POST add a student
function addStudent(req, res) {
  Student.create(req.body)
    .then((student) => res.status(201).json(student))
    .catch((err) => res.status(400).json({ message: err.message }));
}

// PUT update a student
function updateStudent(req, res) {
  Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
    .then((student) => {
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.json(student);
    })
    .catch((err) => res.status(400).json({ message: err.message }));
}

// DELETE a student
function deleteStudent(req, res) {
  Student.findByIdAndDelete(req.params.id)
    .then((student) => {
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.json({ message: "Student deleted" });
    })
    .catch((err) => res.status(400).json({ message: err.message }));
}

module.exports = { getStudents, addStudent, updateStudent, deleteStudent };