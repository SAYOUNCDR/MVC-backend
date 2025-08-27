const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  major: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

// Pre-save hook - automatically hash password before saving
StudentSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    // only hash if password is new/changed
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

// Method to compare password
StudentSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
const Student = mongoose.model("Student", StudentSchema);
module.exports = Student;
