const express = require("express");
const Student = require("../models/students");
const router = express.Router();

router.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

router.post("/students", async (req, res) => {
  try {
    const { name, age, major } = req.body;
    const student = await Student.create({ name, age, major });
    res.status(201).json({ message: "Student inserted", student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
