const express = require("express");
const Course = require("../models/courses");
const router = express.Router();

router.get("/courses", async (req, res) => {
  const courses = await Course.find();
  res.status(200).json(courses);
});

router.post("/courses", async (req, res) => {
  try {
    const { title, description, credits } = req.body;

    if (!title || !description || !credits) {
      return res.status(400).json({ error: "All fields are required" }); // basic validation for empty fields
    }

    const course = await Course.create({ title, description, credits });
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;