const { nanoid} = require ('nanoid');
const Profile = require('../models/profileCreateModel')

//=== PROFILE CREATE ===//

let profileCreatController = (req,res) =>{
    const {email,name,phoneNumber,bloodGroup,gender,dob} = req.body
    
    const id = nanoid(8);

    let profile = new Profile({
        employeeId: id ,
        email: email,
        name: name,
        phoneNumber: phoneNumber,
        bloodGroup: bloodGroup,
        gender: gender,
        dob: dob
    })
    profile.save()

    res.status(201).json({
    succes: true,
    massage: "Profile Create",
  });
}

module.exports = profileCreatController