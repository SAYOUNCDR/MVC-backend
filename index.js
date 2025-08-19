const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Student = require("./models/students");
const Course = require("./models/courses");

const studentsRoute = require("./routes/studentsRoute");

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
app.use("/", studentsRoute);

// post user into db
app.post("/", studentsRoute);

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
