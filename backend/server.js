const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
require("dotenv").config();

const users = require("./users");
const authenticateToken = require("./middleware/authMiddleware");
const authorizeRoles = require("./middleware/roleMiddleware");

const app = express();

app.use(cors());
app.use(express.json());


// HOME ROUTE
app.get("/", (req, res) => {
  res.json({
    message: "JWT + RBAC Server is running"
  });
});


// LOGIN ROUTE
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password"
    });
  }

  const token = jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h"
    }
  );

  res.json({
    message: "Login successful",
    token: token,
    role: user.role
  });
});


// PROTECTED ROUTE - ANY LOGGED-IN USER
app.get(
  "/dashboard",
  authenticateToken,
  (req, res) => {
    res.json({
      message: "Welcome to the protected dashboard",
      user: req.user
    });
  }
);


// ADMIN ONLY
app.get(
  "/admin",
  authenticateToken,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({
      message: "Welcome Admin! You can access this resource."
    });
  }
);


// TEACHER ONLY
app.get(
  "/teacher",
  authenticateToken,
  authorizeRoles("teacher"),
  (req, res) => {
    res.json({
      message: "Welcome Teacher! You can access this resource."
    });
  }
);


// STUDENT ONLY
app.get(
  "/student",
  authenticateToken,
  authorizeRoles("student"),
  (req, res) => {
    res.json({
      message: "Welcome Student! You can access this resource."
    });
  }
);


// ADMIN + TEACHER
app.get(
  "/manage",
  authenticateToken,
  authorizeRoles("admin", "teacher"),
  (req, res) => {
    res.json({
      message: "You have permission to manage resources."
    });
  }
);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});