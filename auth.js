const passport = require("passport");
const localStrategy = require("passport-local").Strategy;
const Student = require("./models/students");

// Local strategy
passport.use(
  new localStrategy(async function (username, password, done) {
    try {
      const user = await Student.findOne({ username });
      if (!user) {
        return done(null, false, { message: "Incorrect username." });
      }
      const isMatch = await user.comparePassword(password);
      if (!isMatch) return done(null, false, { message: "Incorrect password" });
      
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);

module.exports = passport;
