const express = require("express");
const { body } = require("express-validator");
const userController = require("../../controllers/user.controller");
const middleware = require("../../middleware/auth.middleware"); 

const router = express.Router();

// backend data validation
router.post(
    "/register",
    [
        body("username")
            .isLength({ min: 3 })
            .withMessage("user name must be 3 charcters long"),

        body("email")
            .isEmail()
            .withMessage("Enter Valid Email"),

        body("password")
            .isLength({ min: 6 })
            .withMessage("Password Must be 6 Charcters Long"),
    ],
    userController.registerUser,
);

// login User
router.post("/login", [
    body("email")
        .isEmail()
        .withMessage("Enter Valid Email"),

    body("password")
        .isLength({ min: 6 })
        .withMessage("Password Must be 6 Charcters Long"),
    ], 
    userController.loginUser,
)

// user profile
router.get("/profile", middleware.authUser , userController.profileUser);

// user logout
router.get("/logout", middleware.authUser, userController.logoutUser);

// update user
router.put("/update", [
    body("username")
    .isLength({ min : 3})
    .withMessage("username must be 3 charcters long"),
    body("email").isEmail().withMessage("Invalid Email !!")],
    middleware.authUser, userController.updateUser);

// forget password
// create router -- > write logics into service -- > handle req and res into controller -- > call controller into router

router.post("/forget-password", userController.ForgetPassword);

// reset password
router.post("/reset-password", userController.ResetPassword);

module.exports = router;