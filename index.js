const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const studentsRoute = require("./routes/studentsRoute");
const coursesRoute = require("./routes/coursesRoute");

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
app.use("/api/students", studentsRoute);

//Courses route
app.use("/api/courses", coursesRoute);

app.listen(PORT, () => console.log(`Server setared at port number ${PORT}`));
