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

//=== ALL PROFILE/GET PROFILE ===//

let getProfile = async (req,res) =>{
  let data = await Profile .find({})
    res.status(200).json({
      status: true,
      message: "All Profile",
      data: data
    })
  
}

//=== SINGLE PROFILE ===//

let getSingleProfile = async (req,res) =>{
  let {id} = req.params

    let data = await Profile .find({_id:id})
    res.status(200).json({
      status: true,
      message: `${data.name} profile`,
      data: data
    })
}

//=== UPDATE PROFILE ===//

let updateProfile = async (req,res) =>{
  let {id}= req.params

  let data = await Profile.findByIdAndUpdate({_id:id},req.body,{new: true})

      res.status(200).json({
      status: true,
      message: 'Update SuccesFull',
      data: data
    })

}

//=== HOLD PROFILE ===//

let holdProfile = async (req, res) => {
  let { id } = req.body;
  let existingUser = await Profile.findOne({ _id: id });

  existingUser.isHold = true;
  existingUser.save();
  res.send("ok");
};

//=== DELATE PROFILE ===//

let deleteProfile = async (req, res) => {
  let { id } = req.params;

  let existingUser = await Profile.findById(id);
  if (!existingUser) {
    return res.status(404).send("Profile not found");
  }

  existingUser.isHold = true;
  await existingUser.save();

  res.send("Delete");
};

module.exports = {profileCreatController,
  getProfile,
  getSingleProfile,
  updateProfile,
  holdProfile,
  deleteProfile}