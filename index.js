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

app.get("/courses", (req, res) => {
  res.send("This is courses route");
});

app.listen(PORT, () => console.log(`Server setared at port number ${PORT}`));
