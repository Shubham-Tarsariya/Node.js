const userModel = require("../models/user.model");

// get all user
module.exports.getAllUsers = async (req, res) => {
  let allUser = await userModel.find();

  return allUser;
};

// delete user
module.exports.deleteUser = async (id) => {
  const user = await userModel.findByIdAndDelete({ _id: id });

  return user;
};

// update role
module.exports.updateUserRole = async ({userId, role}) => {
  return await userModel.findOneAndUpdate(
    { _id: userId },
    { role },
    { new: true },
  );
};
