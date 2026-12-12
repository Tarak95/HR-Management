const mongoose = require ('mongoose')
const { Schema } = mongoose

const userSchema = new Schema({
  username: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true, // Converts email to lowercase before saving
    trim: true,      // Removes accidental whitespace
    // match: [
    //   /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    //   'Please enter a valid email address'
    // ]
  },

    password: {
    type: String,
    required: [true, 'Password is required'],
    // min: [5, "Too Low"],
    // max: [8, "Too High"],
    // match: [
    //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    //   'Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character.'
    // ]
  },

  photo: {
    type: String
  },

  nod: {
    type: Number,
    min: [10, "Too Low"],
    max: [17, "Too High"],
  },
  address: {
    type: String,
  },

  isLogin: {
    type: Boolean,
    default: false
  }


});

module.exports= mongoose.model ('user',userSchema)
