const Student = require("../models/Student");

// GET all students of the logged-in user (with optional search)
function getStudents(req, res) {
  const search = req.query.search || "";

  const filter = { user: req.user._id };

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { course: { $regex: search, $options: "i" } },
      { status: { $regex: search, $options: "i" } },
    ];
  }

  Student.find(filter)
    .sort({ createdAt: -1 })
    .then((students) => res.json(students))
    .catch((err) => res.status(500).json({ message: err.message }));
}

// POST add a student (saved under the logged-in user)
function addStudent(req, res) {
  const data = { ...req.body, user: req.user._id };

  Student.create(data)
    .then((student) => res.status(201).json(student))
    .catch((err) => res.status(400).json({ message: err.message }));
}

// PUT update a student (only if it belongs to the user)
function updateStudent(req, res) {
  const data = { ...req.body };
  delete data.user;

  Student.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    data,
    { new: true, runValidators: true }
  )
    .then((student) => {
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.json(student);
    })
    .catch((err) => res.status(400).json({ message: err.message }));
}

// DELETE a student (only if it belongs to the user)
function deleteStudent(req, res) {
  Student.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    .then((student) => {
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.json({ message: "Student deleted" });
    })
    .catch((err) => res.status(400).json({ message: err.message }));
}

module.exports = { getStudents, addStudent, updateStudent, deleteStudent };