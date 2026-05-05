const userModel = require("../models/user.model");
const adminService = require("../services/admin.service");

// get all user
module.exports.AllUsers = async (req, res) => {
  try {
    const users = await adminService.getAllUsers();

    return res
      .status(200)
      .json({ msg: "Fetched All Users Successfully", users });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// delete user
module.exports.deleteUser = async (req, res) => {
  try {
    const deleted_user = await adminService.deleteUser(req.params.id);

    if (!deleted_user) {
      return res.status(404).json({ message: "user not found" });
    }

    return res
      .status(200)
      .json({ message: "User Deleted Successfully", user: deleted_user });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// update user role
module.exports.updateRole = async (req, res) => {
  try {
    const { role } = req.body;

    const userId = req.params.id;

    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Access Denied!!" });
    }

    const user = await adminService.updateUserRole({ userId, role });

    return res.status(200).json({ message: "update role of user", user });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};