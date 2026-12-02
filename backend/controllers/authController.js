const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Create a token that lasts 7 days
function createToken(id) {
  return jwt.sign({ id: id }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

// POST /api/auth/register
function register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters" });
  }

  User.findOne({ email: email.toLowerCase() })
    .then((existing) => {
      if (existing) {
        return res.status(400).json({ message: "Email already registered" });
      }

      return bcrypt
        .hash(password, 10)
        .then((hashed) =>
          User.create({ name: name, email: email, password: hashed })
        )
        .then((user) => {
          res.status(201).json({
            token: createToken(user._id),
            user: { id: user._id, name: user.name, email: user.email },
          });
        });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
}

// POST /api/auth/login
function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Please enter email and password" });
  }

  User.findOne({ email: email.toLowerCase() })
    .then((user) => {
      if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
      }

      return bcrypt.compare(password, user.password).then((match) => {
        if (!match) {
          return res.status(400).json({ message: "Invalid email or password" });
        }

        res.json({
          token: createToken(user._id),
          user: { id: user._id, name: user.name, email: user.email },
        });
      });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
}

// GET /api/auth/me (needs token)
function getMe(req, res) {
  res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  });
}

module.exports = { register, login, getMe };