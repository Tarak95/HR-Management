const mongoose = require('mongoose')
const { Schema } = mongoose

const userSchema = new Schema({
  username: {
    type: String,
    required: [true, 'Username is required']
  },

  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    unique: true,
    lowercase: true, // Converts email to lowercase before saving
    trim: true,      // Removes leading/trailing whitespace
    match: [
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Please provide a valid email address'
    ],
  },

  password: {
    type: String,
    required: [true, 'Password is required'],
    min: [5, 'Too Law'],
    max: [8, 'Too High'],
    match: [
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Please provide a valid password'
    ],
  },
  photo: {
    type: String
  },

  nid: {
    type: String,
    min: [11, 'Too Law'],
    max: [17, 'Too High'],
  },

  address: {
    type: String,
  },


});

module.exports = mongoose.model("User", userSchema)