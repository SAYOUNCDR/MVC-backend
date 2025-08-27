const express = require("express");
const Student = require("../models/students");
const bcrypt = require("bcrypt");

// Router for public routes (register, login, etc.)
const registerRouter = express.Router();

// Registration route (open, no auth required)
registerRouter.post("/register", async (req, res) => {
  try {
    const { name, age, major, username, password } = req.body;
    const student = new Student({
      name,
      age,
      major,
      username,
      password,
    });
    await student.save(); // password gets hashed automatically in pre("save")

    res
      .status(201)
      .json({ message: "Student registered successfully", student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Router for protected routes
const protectedRouter = express.Router();

protectedRouter.get("/login", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

module.exports = { registerRouter, protectedRouter };
