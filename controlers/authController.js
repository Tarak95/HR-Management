const { model } = require("mongoose");
const User = require("../models/userScema");
const bcrypt = require("bcrypt");

//=== REGISTRATION CONTROLLER ===//

let registrationController = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email: email });

    if (existingUser) {
      return res.status(400).json({
        succes: false,
        massage: "Email Exist",
      });
    }

    const hash = bcrypt.hashSync(password, 10);

    let creatUser = new User({
      username: username,
      email: email,
      password: hash,
    });

    await creatUser.save();
    res.send({
      id: creatUser._id,
      username: creatUser.username,
      email: creatUser.email,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      succes: false,
      massage: "Server Error",
    });
  }
};

//==== LOGIN CONTROLLER ====/

let loginControler = async (req, res) => {
  let { email, password } = req.body;

  let existingUser = await User.findOne({ email: email });

  if (!existingUser) {
    return res.status(400).json({
      succes: false,
      massage: "Email not founded",
    });
  }

  if (existingUser.isLogin) {
    return res.status(400).json({
      succes: false,
      massage: "Please logout from another device",
    });
  }

  let pass = bcrypt.compareSync(password, existingUser.password);
  if (pass) {
    existingUser.isLogin = true;
    existingUser.save();
    res.status(200).json({
      succes: true,
      massage: "login SuccesFull",
    });
  } else {
    res.status(200).json({
      succes: false, 
      massage: "Invalid Credential",
    });
  }
};

//=== LOGOUT CONTROLLER ===//

let logOutControler = async (req, res) => {
  let { id } = req.body;

  let existingUser = await User.findOne({ _id: id });

  existingUser.isLogin = false;
  existingUser.save();
  res.status(200).json({
    succes: true,
    massage: "logout Dan",
  });
};

module.exports = { registrationController, loginControler, logOutControler };

// ll dite hobe
