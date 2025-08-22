const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Student = require("./models/students");

const localStrategy = require("passport-local").Strategy;

const studentsRoute = require("./routes/studentsRoute");
const coursesRoute = require("./routes/coursesRoute");
const passport = require("passport");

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

//LoggerFunction midleware only appliedd to / i.e home route only
app.get("/", loggerFunction, (req, res) => {
  res.send("Hey this is default route");
});

//Passportjs auth mmiddleware
passport.use(
  new localStrategy(async (username, password, done) => {
    try {
      const user = await Student.findOne({ username: username });
      if (!user) {
        return done(null, false, { message: "Incorrect username." });
      }
      const ispassword = user.password === password ? true : false;
      if (ispassword) {
        return done(null, user);
      } else {
        return done(null, false, { message: "Incorrect password." });
      }
    } catch (error) {
      return done(error);
    }
  })
);
app.use(passport.initialize()); // initialise the passportjs middleware

const localAuthMiddleWare = passport.authenticate("local", { session: false });

//Students route with passport middleware auth
app.use("/api/students", localAuthMiddleWare ,studentsRoute);

//Courses route
app.use("/api/courses", coursesRoute);

app.listen(PORT, () => console.log(`Server setared at port number ${PORT}`));
