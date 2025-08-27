const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const studentsRoute = require("./routes/studentsRoute");
const coursesRoute = require("./routes/coursesRoute");
const passport = require("./auth");

const app = express();
const PORT = process.env.PORT;

mongoose.connect(process.env.MONGODB_URL);

//Middlewares
app.use(express.json()); //for postman
// app.use(express.urlencoded({ extended: false })); // for html form

//Middleware function
const loggerFunction = (req, res, next) => {
  console.log("Yo! This is middleware logger function only for main page");
  next();
};

// app.use(loggerFunction); //This will apply the middleware to all the routes

app.use(passport.initialize()); // initialise the passportjs middleware

const localAuthMiddleWare = passport.authenticate("local", { session: false });

//LoggerFunction midleware only appliedd to / i.e home route only
app.get("/", loggerFunction, (req, res) => {
  res.send("Hey this is default route");
});

// Register route (open, no auth)
app.use("/api/students", studentsRoute.registerRouter);

// Protected student routes
app.use("/api/students", localAuthMiddleWare, studentsRoute.protectedRouter);

//Courses route
app.use("/api/courses", coursesRoute);

app.listen(PORT, () => console.log(`Server setared at port number ${PORT}`));
