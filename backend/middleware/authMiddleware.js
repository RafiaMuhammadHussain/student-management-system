const jwt = require("jsonwebtoken");
const User = require("../models/User");

function protect(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not logged in" });
  }

  const token = header.split(" ")[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  User.findById(decoded.id)
    .select("-password")
    .then((user) => {
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
      req.user = user;
      next();
    })
    .catch((err) => res.status(500).json({ message: err.message }));
}

module.exports = protect;