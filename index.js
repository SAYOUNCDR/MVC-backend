const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Student = require("./models/students");
const Course = require("./models/courses");

const app = express();
const PORT = process.env.PORT;

mongoose.connect("mongodb://127.0.0.1:27017/mvc-backend");

//Middlewares
app.use(express.json()); //for postman
// app.use(express.urlencoded({ extended: false })); // for html form

app.get("/", (req, res) => {
  res.send("Hey this is default route");
});

// get all users data
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// post user into db
app.post("/students", async (req, res) => {
  try {
    const { name, age, major } = req.body;
    const student = await Student.create({ name, age, major });
    res.status(201).json({ message: "Student inserted", student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Courses route
app.get("/courses", async (req, res) => {
  const courses = await Course.find();
  res.status(200).json(courses);
});

app.post("/courses", async (req, res) => {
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

app.listen(PORT, () => console.log(`Server setared at port number ${PORT}`));
